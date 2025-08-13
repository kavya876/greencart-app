require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

const driversRoute = require('./routes/drivers');
const routesRoute = require('./routes/routes');
const ordersRoute = require('./routes/orders');
const simulateRoute = require('./routes/simulate');

const app = express();
connectDB();

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json());

app.use('/api/drivers', driversRoute);
app.use('/api/routes', routesRoute);
app.use('/api/orders', ordersRoute);
app.use('/api/simulate', simulateRoute);

app.get('/', (req,res)=> res.json({ok:true, msg:'GreenCart Backend'}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
