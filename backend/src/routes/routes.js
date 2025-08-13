const express = require('express');
const router = express.Router();
const RouteModel = require('../models/Route');

// GET all
router.get('/', async (req,res)=>{
  const docs = await RouteModel.find().lean();
  res.json(docs);
});

// GET by id
router.get('/:id', async (req,res)=>{
  const doc = await RouteModel.findOne({ routeId: req.params.id }).lean();
  if(!doc) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Route not found'}});
  res.json(doc);
});

// POST create
router.post('/', async (req,res)=>{
  try{
    const { routeId, distanceKm, trafficLevel, baseTimeMinutes } = req.body;
    if(!routeId) return res.status(400).json({ error:{code:'INVALID_INPUT', message:'routeId is required'}});
    const d = new RouteModel({ routeId, distanceKm, trafficLevel, baseTimeMinutes });
    await d.save();
    res.status(201).json(d);
  }catch(err){
    console.error(err);
    res.status(500).json({ error:{code:'SERVER_ERROR', message:'Could not create route'}});
  }
});

// PUT update
router.put('/:id', async (req,res)=>{
  try{
    const upd = await RouteModel.findOneAndUpdate({ routeId: req.params.id }, req.body, { new:true, runValidators:true });
    if(!upd) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Route not found'}});
    res.json(upd);
  }catch(err){
    console.error(err);
    res.status(500).json({ error:{code:'SERVER_ERROR', message:'Could not update route'}});
  }
});

// DELETE
router.delete('/:id', async (req,res)=>{
  const d = await RouteModel.findOneAndDelete({ routeId: req.params.id });
  if(!d) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Route not found'}});
  res.json({ ok:true });
});

module.exports = router;
