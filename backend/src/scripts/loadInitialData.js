require('dotenv').config();
const mongoose = require('mongoose');
const connect = require('../config/db');
const Driver = require('../models/Driver');
const Route = require('../models/Route');
const Order = require('../models/Order');
const fs = require('fs');
const path = require('path');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/greencart';
mongoose.connect(uri, { useNewUrlParser:true, useUnifiedTopology:true }).then(async ()=> {
  console.log('Connected. Loading data...');
  const dataDir = path.join(__dirname,'..','data');
  const drivers = JSON.parse(fs.readFileSync(path.join(dataDir,'drivers.json'),'utf8'));
  const routes = JSON.parse(fs.readFileSync(path.join(dataDir,'routes.json'),'utf8'));
  const orders = JSON.parse(fs.readFileSync(path.join(dataDir,'orders.json'),'utf8'));
  await Driver.deleteMany({});
  await Route.deleteMany({});
  await Order.deleteMany({});
  await Driver.insertMany(drivers);
  await Route.insertMany(routes);
  await Order.insertMany(orders);
  console.log('Data loaded. Exiting.');
  process.exit(0);
}).catch(err=> {
  console.error('DB connect error', err);
  process.exit(1);
});
