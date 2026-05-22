import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Tag, MapPin, CreditCard } from 'lucide-react';

const CartCheckout = () => {
  const navigate = useNavigate();
  const subtotal = 800; // Mock subtotal
  const deliveryFee = 50;
  const tax = subtotal * 0.05;
  const total = subtotal + deliveryFee + tax;

  const handleCheckout = (e) => {
    e.preventDefault();
    alert('Order Placed! Redirecting to tracker...');
    navigate('/account');
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-4xl mx-auto flex flex-col md:flex-row gap-8">
      
      {/* Checkout Form */}
      <div className="flex-grow">
        <h1 className="text-3xl font-display font-extrabold mb-8">Checkout</h1>
        
        <form id="checkout-form" onSubmit={handleCheckout} className="space-y-8">
          {/* Address */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><MapPin className="text-primary-600"/> Delivery Address</h2>
            <textarea required rows="3" placeholder="Enter complete address..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"></textarea>
          </div>

          {/* Payment */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
             <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><CreditCard className="text-primary-600"/> Payment Method</h2>
             <div className="space-y-3">
               <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
                 <input type="radio" name="payment" value="online" required className="w-5 h-5 text-primary-600 focus:ring-primary-500" />
                 <span className="font-bold">Pay Online (Razorpay)</span>
               </label>
               <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
                 <input type="radio" name="payment" value="cod" required className="w-5 h-5 text-primary-600 focus:ring-primary-500" />
                 <span className="font-bold">Cash on Delivery</span>
               </label>
             </div>
          </div>
        </form>
      </div>

      {/* Order Summary */}
      <div className="w-full md:w-96 shrink-0">
        <div className="bg-gray-900 text-white rounded-3xl p-6 shadow-xl sticky top-28">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          
          <div className="space-y-3 text-sm text-gray-300 border-b border-gray-700 pb-4 mb-4">
            <div className="flex justify-between">
              <span>Item Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes (5%)</span>
              <span>₹{tax}</span>
            </div>
          </div>

          <div className="flex justify-between text-xl font-extrabold mb-6">
            <span>Total</span>
            <span className="text-primary-400">₹{total}</span>
          </div>

          <div className="mb-6 relative">
            <input type="text" placeholder="Coupon Code" className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-primary-500" />
            <Tag className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
          </div>

          <button form="checkout-form" type="submit" className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-bold text-lg transition-colors shadow-lg shadow-primary-600/30">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartCheckout;
