const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const routeSchema = new Schema({
  routeId: { type: String, required: true, unique: true },
  distanceKm: { type: Number, required: true },
  trafficLevel: { type: String, enum: ['Low','Medium','High'], default: 'Medium' },
  baseTimeMinutes: { type: Number, required: true }
}, { timestamps: true });
module.exports = mongoose.model('Route', routeSchema);
