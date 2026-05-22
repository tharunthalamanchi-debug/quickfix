const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true },
  type: { type: String, enum: ['percent', 'flat'], required: true },
  value: { type: Number, required: true },
  minOrder: { type: Number, default: 0 },
  applicableTo: { type: String, enum: ['services', 'food', 'both'], required: true },
  expiresAt: { type: Date, required: true },
  usageLimit: { type: Number, default: null }, // null means unlimited
  usedCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Coupon', couponSchema);
