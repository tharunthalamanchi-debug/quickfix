import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import { motion } from 'framer-motion';
import { Navigation, Clock, ShieldCheck, MapPin } from 'lucide-react';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const TrackOrder = () => {
  const { orderId } = useParams();
  const [driverLocation, setDriverLocation] = useState(null);

  useEffect(() => {
    // Connect to socket
    const socket = io(SOCKET_URL);

    // Join tracking room
    socket.emit('join_tracking_room', orderId);

    // Listen for location updates
    socket.on('location_updated', (data) => {
      console.log('Location update received:', data);
      setDriverLocation(data);
    });

    return () => {
      socket.disconnect();
    };
  }, [orderId]);

  return (
    <div className="pt-24 pb-20 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-display font-extrabold mb-6 flex items-center gap-2">
        <Navigation className="text-primary-600" /> Live Tracking
      </h1>
      <p className="text-gray-500 mb-8 font-mono bg-gray-100 px-3 py-1 inline-block rounded-lg">Order #{orderId}</p>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50 overflow-hidden mb-8">
        
        {/* Map Placeholder */}
        <div className="h-80 bg-gray-100 relative flex items-center justify-center overflow-hidden">
           <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
           
           {!driverLocation ? (
             <div className="relative z-10 flex flex-col items-center animate-pulse">
               <Navigation className="w-12 h-12 text-gray-400 mb-2" />
               <span className="font-bold text-gray-500">Waiting for driver location...</span>
             </div>
           ) : (
             <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="relative z-10 flex flex-col items-center"
             >
                <div className="bg-primary-600 text-white p-3 rounded-full shadow-lg shadow-primary-600/40 relative">
                  <span className="absolute -inset-2 bg-primary-600 rounded-full opacity-30 animate-ping"></span>
                  <MapPin className="w-8 h-8 relative z-10" />
                </div>
                <div className="mt-4 bg-white px-4 py-2 rounded-xl shadow-lg font-bold text-gray-900 border border-gray-100 text-center">
                   <p className="text-xs text-gray-500 font-normal">Current Location</p>
                   {driverLocation.lat.toFixed(4)}, {driverLocation.lng.toFixed(4)}
                </div>
             </motion.div>
           )}
        </div>

        {/* Tracking Details */}
        <div className="p-8">
           <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8 border-b border-gray-100 pb-8">
             <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Driver" alt="Driver" className="w-full h-full object-cover" />
                </div>
                <div>
                   <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Your Delivery Partner</p>
                   <h3 className="text-xl font-bold flex items-center gap-1">Ramesh <ShieldCheck className="w-5 h-5 text-green-500" /></h3>
                </div>
             </div>
             
             <div className="bg-yellow-50 px-6 py-3 rounded-2xl border border-yellow-100 text-center">
                <p className="text-sm text-yellow-700 font-bold mb-1 flex items-center gap-1 justify-center"><Clock className="w-4 h-4"/> ETA</p>
                <p className="text-3xl font-extrabold text-yellow-800">12 min</p>
             </div>
           </div>

           <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
              <h3 className="font-bold text-gray-700 mb-2">Delivery Verification</h3>
              <p className="text-gray-500 text-sm mb-4">Please provide this OTP to your delivery partner to complete the order.</p>
              <div className="text-4xl font-mono font-bold tracking-[0.25em] text-gray-900 bg-white inline-block px-8 py-3 rounded-xl border-2 border-dashed border-gray-300">
                9999
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
