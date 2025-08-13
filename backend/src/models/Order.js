const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const orderSchema = new Schema({
  orderId: { type: String, required: true, unique: true },
  valueRs: { type: Number, required: true },
  assignedRouteId: { type: String, required: true },
  deliveryTimestamp: { type: Date },
  status: { type: String, enum: ['pending','in_progress','delivered'], default: 'pending' },
  assignedDriverId: { type: Schema.Types.ObjectId, ref: 'Driver' }
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);
