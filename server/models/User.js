const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true }, // will be hashed
  role: {
    type: String,
    enum: ['user', 'worker', 'delivery', 'admin'],
    default: 'user'
  },
  avatar: { type: String, default: '' },
  addresses: [{
    label: String,
    street: String,
    city: String,
    lat: Number,
    lng: Number
  }],
  isVerified: { type: Boolean, default: false },
  otp: { type: String },
  refreshToken: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
