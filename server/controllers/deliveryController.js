const FoodOrder = require('../models/FoodOrder');
const DeliveryBoy = require('../models/DeliveryBoy');

// @desc    Get nearby available orders (placeholder logic for nearby)
// @route   GET /api/delivery/available-orders
// @access  Private (Delivery)
const getAvailableOrders = async (req, res) => {
  try {
    // In a real app, use geospatial queries based on delivery boy's current location
    const orders = await FoodOrder.find({ status: { $in: ['Placed', 'Preparing'] }, deliveryBoy: { $exists: false } })
      .populate('restaurant', 'name location address')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Accept an order
// @route   PUT /api/delivery/accept/:orderId
// @access  Private (Delivery)
const acceptOrder = async (req, res) => {
  try {
    const order = await FoodOrder.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    if (order.deliveryBoy) return res.status(400).json({ message: 'Order already accepted' });

    let deliveryBoy = await DeliveryBoy.findOne({ user: req.user._id });
    if (!deliveryBoy) {
      // Lazy creation for demo if they don't have profile setup
      deliveryBoy = await DeliveryBoy.create({ user: req.user._id, vehicle: 'Bike', licenseNumber: 'TEMP' });
    }

    order.deliveryBoy = req.user._id;
    order.statusHistory.push({ status: 'Confirmed' }); // or whichever next status
    await order.save();

    deliveryBoy.currentOrder = order._id;
    await deliveryBoy.save();

    res.json({ message: 'Order accepted', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update live location
// @route   PUT /api/delivery/location
// @access  Private (Delivery)
const updateLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    await DeliveryBoy.findOneAndUpdate(
      { user: req.user._id },
      { 'location.lat': lat, 'location.lng': lng },
      { new: true, upsert: true }
    );
    res.json({ message: 'Location updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAvailableOrders,
  acceptOrder,
  updateLocation
};
