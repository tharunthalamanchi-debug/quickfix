import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Briefcase, ShoppingBag, ShieldCheck, TrendingUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Revenue', value: '₹1.2M', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Total Users', value: '14,203', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Active Bookings', value: '342', icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Live Orders', value: '89', icon: ShoppingBag, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  ];

  const pendingWorkers = [
    { id: 'WK-551', name: 'Vikram Singh', profession: 'Carpenter', docs: 'Aadhaar, PAN' },
    { id: 'WK-552', name: 'Sita Devi', profession: 'Cleaner', docs: 'Aadhaar' },
  ];

  const handleVerify = (id) => {
    alert(`Worker ${id} verified and blue badge assigned!`);
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto flex flex-col md:flex-row gap-8 min-h-screen">
      
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <div className="bg-gray-900 rounded-3xl p-6 shadow-xl text-white sticky top-28">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-800">
             <ShieldCheck className="w-8 h-8 text-primary-500" />
             <h2 className="font-bold text-xl font-display">Admin Portal</h2>
          </div>
          
          <nav className="space-y-2">
            <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'overview' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <TrendingUp className="w-5 h-5"/> Overview
            </button>
            <button onClick={() => setActiveTab('workers')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'workers' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <Briefcase className="w-5 h-5"/> Verify Workers
            </button>
            <button onClick={() => setActiveTab('restaurants')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'restaurants' ? 'bg-primary-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <ShoppingBag className="w-5 h-5"/> Restaurants
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow">
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-display font-extrabold mb-8">Platform Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                    <stat.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                    <h3 className="text-2xl font-extrabold text-gray-900">{stat.value}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
               <h2 className="text-xl font-bold mb-6">Recent Platform Activity</h2>
               <div className="space-y-4">
                 <div className="flex items-center justify-between py-3 border-b border-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <p className="font-medium">New Food Order <span className="text-gray-400 font-normal">#FD-9821</span></p>
                    </div>
                    <span className="text-sm text-gray-400">2 mins ago</span>
                 </div>
                 <div className="flex items-center justify-between py-3 border-b border-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <p className="font-medium">Service Completed <span className="text-gray-400 font-normal">#BK-552</span></p>
                    </div>
                    <span className="text-sm text-gray-400">15 mins ago</span>
                 </div>
                 <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                      <p className="font-medium">New Worker Reg. <span className="text-gray-400 font-normal">#WK-553</span></p>
                    </div>
                    <span className="text-sm text-gray-400">1 hr ago</span>
                 </div>
               </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'workers' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-display font-extrabold mb-8 flex items-center gap-2">
              <AlertCircle className="text-yellow-500 w-8 h-8"/> Pending Verifications
            </h1>
            
            <div className="space-y-4">
              {pendingWorkers.map((worker) => (
                <div key={worker.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-xl mb-1">{worker.name}</h3>
                    <p className="text-primary-600 font-medium text-sm mb-2">{worker.profession}</p>
                    <p className="text-gray-500 text-sm">Uploaded Docs: <span className="font-bold text-gray-700">{worker.docs}</span></p>
                  </div>
                  <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 px-6 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200">View Docs</button>
                    <button onClick={() => handleVerify(worker.id)} className="flex-1 px-6 py-2 bg-green-500 text-white font-bold rounded-xl hover:bg-green-600 flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5"/> Verify
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        
        {activeTab === 'restaurants' && (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="text-3xl font-display font-extrabold mb-8">Restaurant Management</h1>
              <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center text-gray-500">
                <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p>Restaurant approval dashboard placeholder.</p>
              </div>
           </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
