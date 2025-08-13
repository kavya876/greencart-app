const dayjs = require('dayjs');

function parseHHMM(hhmm) {
  if(typeof hhmm !== 'string') return null;
  const parts = hhmm.split(':');
  if(parts.length !== 2) return null;
  const hh = parseInt(parts[0],10);
  const mm = parseInt(parts[1],10);
  if(Number.isNaN(hh) || Number.isNaN(mm) || hh<0 || hh>23 || mm<0 || mm>59) return null;
  return { hh, mm };
}
function minutesToHours(min){ return min/60; }

async function runSimulation({ numberOfDrivers, routeStartTime, maxHoursPerDriverPerDay }, models) {
  const { Driver, Route, Order } = models;
  const start = parseHHMM(routeStartTime);
  if(!start) throw { status:400, code:'INVALID_INPUT', message:'routeStartTime must be string HH:MM' };

  // fetch data
  const allDrivers = await Driver.find().lean();
  if(numberOfDrivers > allDrivers.length) {
    throw { status:400, code:'INVALID_INPUT', message:`numberOfDrivers (${numberOfDrivers}) exceeds available drivers (${allDrivers.length})`};
  }
  const drivers = allDrivers.slice(0, numberOfDrivers);
  const routesArr = await Route.find().lean();
  const orders = await Order.find({ status: 'pending' }).lean();

  const routes = Object.fromEntries(routesArr.map(r => [r.routeId, r]));

  // build driver slots
  const driverSlots = drivers.map(d => ({
    driverId: d._id.toString(),
    name: d.name,
    availableHours: Math.max(0, maxHoursPerDriverPerDay - (d.currentShiftHours || 0)),
    wasFatiguedYesterday: Array.isArray(d.past7DaysHours) && d.past7DaysHours.length>0 && d.past7DaysHours[0] > 8,
    assignedOrders: [],
    totalAssignedMinutes: 0
  }));

  // sort orders by value (high first)
  const pendingOrders = orders.slice().sort((a,b)=> b.valueRs - a.valueRs);

  const assignments = [];
  const warnings = [];

  for(const order of pendingOrders){
    const route = routes[order.assignedRouteId];
    if(!route){
      warnings.push(`Route ${order.assignedRouteId} not found for order ${order.orderId}`);
      continue;
    }
    const baseMin = route.baseTimeMinutes;
    let assigned = false;
    // choose driver with most availableHours who can fit the route
    driverSlots.sort((a,b)=> b.availableHours - a.availableHours);
    for(const drv of driverSlots){
      const fatigueMultiplier = drv.wasFatiguedYesterday ? 1.3 : 1.0;
      const effMinutes = Math.ceil(baseMin * fatigueMultiplier);
      const effHours = minutesToHours(effMinutes);
      if(drv.availableHours + 1e-9 >= effHours){
        drv.availableHours -= effHours;
        drv.assignedOrders.push(order.orderId);
        drv.totalAssignedMinutes += effMinutes;

        const penalty = (effMinutes > (baseMin + 10)) ? 50 : 0;
        const deliveredOnTime = penalty === 0;
        const bonus = (order.valueRs > 1000 && deliveredOnTime) ? 0.10 * order.valueRs : 0;
        const fuelPerKm = 5 + (route.trafficLevel === 'High' ? 2 : 0);
        const fuelCost = +(fuelPerKm * route.distanceKm).toFixed(2);
        const profit = +(order.valueRs + bonus - penalty - fuelCost).toFixed(2);

        assignments.push({
          orderId: order.orderId,
          driverId: drv.driverId,
          routeId: route.routeId,
          deliveredOnTime,
          penalty,
          bonus,
          fuelCost,
          profit,
          effectiveMinutes: effMinutes
        });
        assigned = true;
        break;
      }
    }
    if(!assigned){
      warnings.push(`Order ${order.orderId} unassigned due to driver hours limit`);
    }
  }

  const totals = assignments.reduce((acc,a)=>{
    acc.totalProfit += a.profit;
    acc.totalFuelCost += a.fuelCost;
    acc.totalPenalties += a.penalty;
    acc.totalBonuses += a.bonus;
    if(a.deliveredOnTime) acc.onTime++;
    acc.total++;
    return acc;
  }, { totalProfit:0, totalFuelCost:0, totalPenalties:0, totalBonuses:0, onTime:0, total:0 });

  const efficiencyScore = totals.total === 0 ? 0 : (totals.onTime / totals.total) * 100;

  const driverUtilization = driverSlots.map(d=>({
    driverId: d.driverId,
    assignedHours: +(d.totalAssignedMinutes/60).toFixed(2),
    remainingHours: +d.availableHours.toFixed(2)
  }));

  return {
    kpis: {
      totalProfit: Math.round(totals.totalProfit*100)/100,
      efficiencyScore: Math.round(efficiencyScore*100)/100,
      onTimeDeliveries: totals.onTime,
      totalDeliveries: totals.total,
      totalFuelCost: Math.round(totals.totalFuelCost*100)/100,
      totalPenalties: totals.totalPenalties,
      totalBonuses: Math.round(totals.totalBonuses*100)/100
    },
    assignments,
    warnings,
    driverUtilization
  };
}

module.exports = { runSimulation };
