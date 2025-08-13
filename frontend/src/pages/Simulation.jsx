import React, { useState } from 'react';
import axios from 'axios';

export default function Simulation(){
  const [form, setForm] = useState({ numberOfDrivers:3, routeStartTime:'09:00', maxHoursPerDriverPerDay:8 });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function runSim(e){
    e && e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try{
      const res = await axios.post('/api/simulate', form);
      setResult(res.data);
    }catch(err){
      console.error(err);
      setError(err.response?.data || { message: err.message });
    }finally{ setLoading(false); }
  }

  return (
    <div>
      <h2>Run Simulation</h2>
      <form onSubmit={runSim} style={{ display:'grid', gap:8, maxWidth:400 }}>
        <label>Number of Drivers
          <input type="number" value={form.numberOfDrivers} onChange={e=>setForm({...form, numberOfDrivers: parseInt(e.target.value||0)})} />
        </label>
        <label>Route Start Time (HH:MM)
          <input value={form.routeStartTime} onChange={e=>setForm({...form, routeStartTime: e.target.value})} />
        </label>
        <label>Max Hours per Driver per Day
          <input type="number" value={form.maxHoursPerDriverPerDay} onChange={e=>setForm({...form, maxHoursPerDriverPerDay: parseFloat(e.target.value||0)})} />
        </label>
        <div>
          <button disabled={loading} type="submit">{loading? 'Running...':'Run Simulation'}</button>
        </div>
      </form>

      {error && <pre style={{ background:'#fee', padding:10, marginTop:10 }}>{JSON.stringify(error, null, 2)}</pre>}
      {result && (
        <div style={{ marginTop:20 }}>
          <h3>KPIs</h3>
          <pre>{JSON.stringify(result.kpis, null, 2)}</pre>
          <h3>Assignments (first 10)</h3>
          <pre>{JSON.stringify(result.assignments.slice(0,10), null, 2)}</pre>
          {result.warnings && result.warnings.length>0 && (
            <>
              <h4>Warnings</h4>
              <pre>{JSON.stringify(result.warnings, null, 2)}</pre>
            </>
          )}
        </div>
      )}
    </div>
  );
}
