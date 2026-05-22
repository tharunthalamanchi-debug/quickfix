const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  category: { type: String },
  image: { type: String },
  isVeg: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  rating: { type: Number, default: 0 },
  numOrders: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('FoodItem', foodItemSchema);
