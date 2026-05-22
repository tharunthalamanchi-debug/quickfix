const mongoose = require('mongoose');

const deliveryBoySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  vehicle: {
    type: String,
    enum: ['Bike', 'Scooter', 'Cycle'],
    required: true
  },
  licenseNumber: { type: String, required: true },
  isOnline: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  location: {
    lat: { type: Number },
    lng: { type: Number }
  },
  currentOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodOrder' },
  rating: { type: Number, default: 0 },
  completedDeliveries: { type: Number, default: 0 },
  earnings: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('DeliveryBoy', deliveryBoySchema);
