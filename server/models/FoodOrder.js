const mongoose = require('mongoose');

const foodOrderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },
  items: [{
    foodItem: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem', required: true },
    qty: { type: Number, required: true },
    price: { type: Number, required: true }
  }],
  deliveryAddress: {
    street: String,
    city: String,
    lat: Number,
    lng: Number
  },
  deliveryBoy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: {
    type: String,
    enum: ['Placed', 'Confirmed', 'Preparing', 'PickedUp', 'Delivered', 'Cancelled'],
    default: 'Placed'
  },
  statusHistory: [{
    status: { type: String },
    timestamp: { type: Date, default: Date.now }
  }],
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, required: true },
  tax: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['Cash', 'Online'], required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
  estimatedDelivery: { type: Date },
  otp: { type: String, required: true },
  review: {
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String }
  }
}, { timestamps: true });

module.exports = mongoose.model('FoodOrder', foodOrderSchema);
