const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const driverSchema = new Schema({
  name: { type: String, required: true },
  currentShiftHours: { type: Number, default: 0 },
  past7DaysHours: { type: [Number], default: [] }
}, { timestamps: true });
module.exports = mongoose.model('Driver', driverSchema);
