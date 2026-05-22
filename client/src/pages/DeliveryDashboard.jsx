import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Package, CheckCircle2 } from 'lucide-react';
import io from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const DeliveryDashboard = () => {
  const [isOnline, setIsOnline] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);
  
  // Mock available orders
  const availableOrders = [
    { id: 'FD-1122', restaurant: 'Spicy Delight', restAddress: 'Bandra West', dropAddress: 'Andheri East', dist: '5.2 km', pay: 80 },
    { id: 'FD-1123', restaurant: 'Green Bowl', restAddress: 'Juhu', dropAddress: 'Vile Parle', dist: '2.1 km', pay: 50 },
  ];

  const handleAccept = (order) => {
    setActiveOrder(order);
  };

  const [otpInput, setOtpInput] = useState('');
  
  const handleDeliver = (e) => {
    e.preventDefault();
    if (otpInput === '9999') { // mock OTP
      alert('Order Delivered Successfully!');
      setActiveOrder(null);
      setOtpInput('');
    } else {
      alert('Invalid OTP from customer.');
    }
  }

  // Socket logic for emitting location
  useEffect(() => {
    let interval;
    if (isOnline && activeOrder) {
      const socket = io(SOCKET_URL);
      
      // Simulate moving location every 3 seconds
      let lat = 19.0760;
      let lng = 72.8777;
      
      interval = setInterval(() => {
        lat += 0.001; // dummy movement
        lng += 0.001;
        socket.emit('update_location', { roomId: activeOrder.id, lat, lng });
        console.log('Emitted location', lat, lng);
      }, 3000);

      return () => {
        clearInterval(interval);
        socket.disconnect();
      };
    }
  }, [isOnline, activeOrder]);

  return (
    <div className="pt-24 pb-20 px-6 max-w-5xl mx-auto flex flex-col md:flex-row gap-8 min-h-[85vh]">
      
      {/* Sidebar Controls */}
      <div className="w-full md:w-80 shrink-0">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-lg mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-xl">Status</h2>
            <button 
              onClick={() => setIsOnline(!isOnline)}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${isOnline ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${isOnline ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <p className="text-gray-500 text-sm mb-1">Today's Earnings</p>
            <h3 className="text-3xl font-extrabold text-gray-900">₹450</h3>
            <p className="text-green-600 font-bold text-sm mt-2 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-4 h-4"/> 6 Deliveries
            </p>
          </div>
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-grow">
        {!isOnline ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 p-10 text-center">
            <Package className="w-20 h-20 mb-4 opacity-50" />
            <h2 className="text-2xl font-bold mb-2">You are Offline</h2>
            <p>Toggle your status to online to start receiving delivery requests in your area.</p>
          </div>
        ) : activeOrder ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl border border-primary-200 overflow-hidden shadow-xl shadow-primary-100/50"
          >
            {/* Fake Map area */}
            <div className="h-64 bg-blue-50 flex items-center justify-center relative">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
              <div className="relative z-10 flex flex-col items-center">
                <Navigation className="w-12 h-12 text-primary-600 mb-2" />
                <span className="font-bold text-primary-800 bg-white px-4 py-2 rounded-full shadow-md">Live Tracking Active</span>
              </div>
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{activeOrder.id}</h2>
                  <p className="text-primary-600 font-bold">Payout: ₹{activeOrder.pay}</p>
                </div>
                <span className="bg-yellow-100 text-yellow-700 font-bold px-4 py-2 rounded-full text-sm animate-pulse">On The Way</span>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="mt-1"><Package className="w-6 h-6 text-gray-400"/></div>
                  <div>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Pickup</p>
                    <p className="font-bold">{activeOrder.restaurant}</p>
                    <p className="text-gray-600 text-sm">{activeOrder.restAddress}</p>
                  </div>
                </div>
                
                <div className="w-0.5 h-6 bg-gray-200 ml-3"></div>
                
                <div className="flex gap-4">
                  <div className="mt-1"><MapPin className="w-6 h-6 text-primary-500"/></div>
                  <div>
                     <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Dropoff</p>
                     <p className="font-bold text-gray-900">{activeOrder.dropAddress}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <h3 className="font-bold mb-4 text-center">Complete Delivery</h3>
                <form onSubmit={handleDeliver} className="flex gap-3">
                  <input type="text" placeholder="Enter Customer OTP" maxLength="4" required value={otpInput} onChange={e => setOtpInput(e.target.value)}
                         className="flex-grow px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 text-center font-mono font-bold text-xl tracking-widest outline-none" />
                  <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white px-6 rounded-xl font-bold transition-colors">
                    Verify
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6">Nearby Orders</h2>
            <div className="space-y-4">
              {availableOrders.map((order, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={order.id}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-center gap-4"
                >
                  <div className="w-full md:w-auto">
                    <div className="flex items-center gap-2 mb-2">
                       <span className="font-bold text-lg">{order.restaurant}</span>
                       <span className="text-sm text-gray-500">• {order.dist}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="font-medium text-gray-900">Pickup:</span> {order.restAddress} <br/>
                      <span className="font-medium text-gray-900">Drop:</span> {order.dropAddress}
                    </div>
                  </div>
                  
                  <div className="w-full md:w-auto flex md:flex-col items-center justify-between md:items-end gap-4">
                    <div className="text-xl font-extrabold text-green-600">₹{order.pay}</div>
                    <button onClick={() => handleAccept(order)} className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-gray-800 transition-colors w-full md:w-auto">
                      Accept
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryDashboard;
