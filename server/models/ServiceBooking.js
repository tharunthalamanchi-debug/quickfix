const mongoose = require('mongoose');

const serviceBookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  worker: { type: mongoose.Schema.Types.ObjectId, ref: 'Worker', required: true },
  serviceType: { type: String, required: true },
  description: { type: String, required: true },
  scheduledAt: { type: Date, required: true },
  address: {
    street: String,
    city: String,
    lat: Number,
    lng: Number
  },
  status: {
    type: String,
    enum: ['Pending', 'Accepted', 'OnTheWay', 'InProgress', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  statusHistory: [{
    status: { type: String },
    timestamp: { type: Date, default: Date.now }
  }],
  hoursWorked: { type: Number },
  totalAmount: { type: Number },
  paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
  otp: { type: String, required: true },
  review: {
    rating: { type: Number, min: 1, max: 5 },
    comment: { type: String }
  }
}, { timestamps: true });

module.exports = mongoose.model('ServiceBooking', serviceBookingSchema);
