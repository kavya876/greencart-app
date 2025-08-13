const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { runSimulation } = require('../services/simulationService');
const Driver = require('../models/Driver');
const Route = require('../models/Route');
const Order = require('../models/Order');

const schema = Joi.object({
  numberOfDrivers: Joi.number().integer().min(1).required(),
  routeStartTime: Joi.string().pattern(/^\d{2}:\d{2}$/).required(),
  maxHoursPerDriverPerDay: Joi.number().positive().required()
});

router.post('/', async (req,res)=>{
  const { error, value } = schema.validate(req.body);
  if(error) return res.status(400).json({ error:{ code:'INVALID_INPUT', message: error.message }});
  try{
    const result = await runSimulation(value, { Driver, Route, Order });
    res.json(result);
  }catch(err){
    console.error(err);
    if(err.status) return res.status(err.status).json({ error:{ code: err.code || 'SIM_ERROR', message: err.message }});
    res.status(500).json({ error:{ code:'SERVER_ERROR', message: 'Internal error' }});
  }
});

module.exports = router;
