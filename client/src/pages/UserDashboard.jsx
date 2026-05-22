import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle2, ChevronRight, MapPin, Navigation } from 'lucide-react';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('services');

  // Mock data
  const mockBookings = [
    { id: 'BK-1234', worker: 'Raj Kumar', service: 'Plumber', date: '2026-05-22', status: 'Accepted', otp: '4321', total: 800 },
    { id: 'BK-0987', worker: 'Anita Sharma', service: 'Electrician', date: '2026-05-18', status: 'Completed', otp: '8765', total: 450 },
  ];

  const mockOrders = [
    { id: 'FD-5566', restaurant: 'Spicy Delight', items: '2x Biryani', date: '2026-05-21', status: 'Preparing', total: 650 },
  ];

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg shadow-gray-100/50 sticky top-28">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-xl">
                JD
              </div>
              <div>
                <h3 className="font-bold">John Doe</h3>
                <p className="text-sm text-gray-500">user@example.com</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              <button onClick={() => setActiveTab('services')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'services' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Service Bookings
              </button>
              <button onClick={() => setActiveTab('food')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'food' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Food Orders
              </button>
              <button onClick={() => setActiveTab('settings')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'settings' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'}`}>
                Settings
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow">
          <h1 className="text-3xl font-display font-extrabold mb-6">
            {activeTab === 'services' && 'My Service Bookings'}
            {activeTab === 'food' && 'My Food Orders'}
            {activeTab === 'settings' && 'Account Settings'}
          </h1>

          {activeTab === 'services' && (
            <div className="space-y-4">
              {mockBookings.map((booking, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={booking.id} 
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-gray-500">{booking.id}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        booking.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{booking.worker} <span className="text-gray-500 font-normal">({booking.service})</span></h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1 mt-1"><Clock className="w-4 h-4"/> {booking.date}</p>
                  </div>
                  
                  <div className="flex flex-col items-end w-full sm:w-auto">
                    <div className="text-xl font-bold mb-2">₹{booking.total}</div>
                    {booking.status !== 'Completed' && (
                      <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 text-sm w-full text-center sm:w-auto">
                        OTP: <span className="font-mono font-bold tracking-widest text-primary-600">{booking.otp}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === 'food' && (
            <div className="space-y-4">
              {mockOrders.map((order, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={order.id} 
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-gray-500">{order.id}</span>
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                        {order.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{order.restaurant}</h3>
                    <p className="text-sm text-gray-600 mt-1">{order.items}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1"><Clock className="w-4 h-4"/> {order.date}</p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                    <div className="text-xl font-bold">₹{order.total}</div>
                    {order.status !== 'Delivered' && (
                      <Link to={`/food/track/${order.id}`} className="flex items-center gap-2 bg-primary-50 text-primary-600 px-4 py-2 rounded-xl text-sm font-bold border border-primary-200 hover:bg-primary-100 transition-colors w-full sm:w-auto justify-center">
                        <Navigation className="w-4 h-4" /> Track Live
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
