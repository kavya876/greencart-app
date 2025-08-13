const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// GET all (with basic pagination)
router.get('/', async (req,res)=>{
  const page = Math.max(1, parseInt(req.query.page||1));
  const limit = Math.max(10, parseInt(req.query.limit||100));
  const docs = await Order.find().skip((page-1)*limit).limit(limit).lean();
  res.json(docs);
});

// GET by id
router.get('/:id', async (req,res)=>{
  const doc = await Order.findOne({ orderId: req.params.id }).lean();
  if(!doc) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Order not found'}});
  res.json(doc);
});

// POST create
router.post('/', async (req,res)=>{
  try{
    const { orderId, valueRs, assignedRouteId, deliveryTimestamp } = req.body;
    if(!orderId) return res.status(400).json({ error:{code:'INVALID_INPUT', message:'orderId is required'}});
    const d = new Order({ orderId, valueRs, assignedRouteId, deliveryTimestamp });
    await d.save();
    res.status(201).json(d);
  }catch(err){
    console.error(err);
    res.status(500).json({ error:{code:'SERVER_ERROR', message:'Could not create order'}});
  }
});

// PUT update
router.put('/:id', async (req,res)=>{
  try{
    const upd = await Order.findOneAndUpdate({ orderId: req.params.id }, req.body, { new:true, runValidators:true });
    if(!upd) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Order not found'}});
    res.json(upd);
  }catch(err){
    console.error(err);
    res.status(500).json({ error:{code:'SERVER_ERROR', message:'Could not update order'}});
  }
});

// DELETE
router.delete('/:id', async (req,res)=>{
  const d = await Order.findOneAndDelete({ orderId: req.params.id });
  if(!d) return res.status(404).json({ error:{code:'NOT_FOUND', message:'Order not found'}});
  res.json({ ok:true });
});

module.exports = router;
