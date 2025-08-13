const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');

// GET all
router.get('/', async (req,res)=>{
  const docs = await Driver.find().lean();
  res.json(docs);
});

// GET by id
router.get('/:id', async (req,res)=>{
  const doc = await Driver.findById(req.params.id).lean();
  if(!doc) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Driver not found'}});
  res.json(doc);
});

// POST create
router.post('/', async (req,res)=>{
  try{
    const { name, currentShiftHours, past7DaysHours } = req.body;
    if(!name) return res.status(400).json({ error:{code:'INVALID_INPUT', message:'name is required'}});
    const d = new Driver({ name, currentShiftHours, past7DaysHours });
    await d.save();
    res.status(201).json(d);
  }catch(err){
    console.error(err);
    res.status(500).json({ error:{code:'SERVER_ERROR', message:'Could not create driver'}});
  }
});

// PUT update
router.put('/:id', async (req,res)=>{
  try{
    const upd = await Driver.findByIdAndUpdate(req.params.id, req.body, { new:true, runValidators:true });
    if(!upd) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Driver not found'}});
    res.json(upd);
  }catch(err){
    console.error(err);
    res.status(500).json({ error:{code:'SERVER_ERROR', message:'Could not update driver'}});
  }
});

// DELETE
router.delete('/:id', async (req,res)=>{
  const d = await Driver.findByIdAndDelete(req.params.id);
  if(!d) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Driver not found'}});
  res.json({ ok:true });
});

module.exports = router;
