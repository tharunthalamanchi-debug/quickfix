import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, MapPin, Navigation } from 'lucide-react';

const WorkerDashboard = () => {
  // Mock data for worker
  const mockJobs = [
    { id: 'BK-1234', customer: 'John Doe', address: '123 Main St, Mumbai', date: 'Today, 2:00 PM', status: 'Accepted', total: 800 },
  ];

  const [otpInput, setOtpInput] = useState('');

  const handleComplete = (e) => {
    e.preventDefault();
    if (otpInput === '4321') {
      alert('Job marked as completed successfully!');
    } else {
      alert('Invalid OTP. Ask the customer for the correct 4-digit code.');
    }
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-display font-extrabold mb-8">Worker Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 font-medium mb-1">Today's Earnings</p>
          <h2 className="text-3xl font-extrabold text-gray-900">₹1,200</h2>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 font-medium mb-1">Active Jobs</p>
          <h2 className="text-3xl font-extrabold text-gray-900">1</h2>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 font-medium mb-1">Completed (Week)</p>
          <h2 className="text-3xl font-extrabold text-gray-900">14</h2>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Active Jobs</h2>
      
      <div className="space-y-6">
        {mockJobs.map(job => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            key={job.id} 
            className="bg-white rounded-3xl p-6 border border-primary-100 shadow-lg shadow-primary-50 overflow-hidden relative"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-primary-500"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-bold text-gray-500">{job.id}</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{job.status}</span>
                </div>
                <h3 className="text-xl font-bold mb-1">{job.customer}</h3>
                <div className="space-y-1 text-gray-600 text-sm">
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4"/> {job.address}</p>
                  <p className="flex items-center gap-2"><Clock className="w-4 h-4"/> {job.date}</p>
                </div>
              </div>
              
              <div className="w-full md:w-auto bg-gray-50 p-4 rounded-2xl border border-gray-200 flex flex-col items-center">
                <p className="text-sm font-bold text-gray-700 mb-2">Complete Job</p>
                <form onSubmit={handleComplete} className="flex gap-2 w-full">
                  <input 
                    type="text" 
                    placeholder="Enter OTP" 
                    maxLength="4"
                    required
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none text-center font-mono font-bold tracking-widest"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                  />
                  <button type="submit" className="bg-primary-600 text-white p-2 rounded-xl hover:bg-primary-700">
                    <CheckCircle2 className="w-6 h-6" />
                  </button>
                </form>
                <p className="text-xs text-gray-500 mt-2 text-center">Ask customer for the 4-digit code</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100 flex gap-4">
              <button className="flex-1 py-3 bg-gray-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                <Navigation className="w-5 h-5"/> Navigate
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WorkerDashboard;
