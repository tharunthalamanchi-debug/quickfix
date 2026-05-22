import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const BookingForm = () => {
  const { workerId } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    description: '',
    estimatedHours: 1
  });

  const workerRate = 400; // Mock rate

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate booking creation
    alert('Booking Confirmed! You will now be redirected to your dashboard.');
    navigate('/account');
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-3xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100/50"
      >
        <h1 className="text-3xl font-display font-extrabold mb-6">Book Service</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Date</label>
              <input type="date" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" 
                     onChange={e => setFormData({...formData, date: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Time</label>
              <input type="time" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                     onChange={e => setFormData({...formData, time: e.target.value})} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Service Address</label>
            <textarea required rows="2" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Describe the Issue</label>
            <textarea required rows="3" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Hours</label>
            <input type="number" min="1" max="10" required value={formData.estimatedHours}
                   className="w-full md:w-1/3 px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                   onChange={e => setFormData({...formData, estimatedHours: e.target.value})} />
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl mt-8">
            <h3 className="font-bold text-lg mb-4">Price Preview</h3>
            <div className="flex justify-between mb-2 text-gray-600">
              <span>Hourly Rate</span>
              <span>₹{workerRate}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Estimated Hours</span>
              <span>x {formData.estimatedHours}</span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-4 border-t border-gray-200">
              <span>Total Estimated</span>
              <span className="text-primary-600">₹{workerRate * formData.estimatedHours}</span>
            </div>
          </div>

          <button type="submit" className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/20">
            Confirm Booking
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default BookingForm;
