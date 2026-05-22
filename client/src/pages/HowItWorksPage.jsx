import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Smartphone, CheckCircle, Navigation, ShieldCheck } from 'lucide-react';

const HowItWorksPage = () => {
  const steps = [
    {
      icon: Smartphone,
      title: "1. Choose Your Need",
      desc: "Whether you need a leaky pipe fixed by a professional plumber or a hot meal delivered from your favorite restaurant, open QuickFix and select your service.",
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      icon: CheckCircle,
      title: "2. Confirm Details",
      desc: "Set your schedule for home services, or review your food cart. Get a transparent price breakdown with zero hidden fees. Checkout securely.",
      color: "text-yellow-600",
      bg: "bg-yellow-100"
    },
    {
      icon: Navigation,
      title: "3. Live Tracking",
      desc: "Watch on the map in real-time as your delivery partner speeds towards you, or track when your service professional is scheduled to arrive.",
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      icon: ShieldCheck,
      title: "4. Secure OTP Completion",
      desc: "At the door, provide the unique 4-digit OTP from your app to the worker. This ensures jobs are only marked complete when you are fully satisfied.",
      color: "text-green-600",
      bg: "bg-green-100"
    }
  ];

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto min-h-[85vh]">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-5xl font-display font-extrabold mb-6 text-gray-900">How <span className="text-primary-600">QuickFix</span> Works</h1>
        <p className="text-xl text-gray-600">The most seamless platform unifying your daily home services and instant food cravings.</p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line connecting steps */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
        
        <div className="space-y-16">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center justify-between gap-8 md:gap-16`}
            >
              {/* Content Box */}
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'} bg-white p-8 rounded-3xl shadow-xl shadow-gray-100/50 border border-gray-100 relative z-10`}
              >
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{step.desc}</p>
              </motion.div>
              
              {/* Center Icon */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative z-10 shrink-0"
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center border-4 border-white shadow-lg ${step.bg} ${step.color}`}>
                  <step.icon className="w-10 h-10" />
                </div>
              </motion.div>
              
              {/* Empty Spacer */}
              <div className="hidden md:block w-full md:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-24 text-center">
        <div className="inline-block bg-gray-900 p-8 md:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
           <h2 className="text-3xl font-display font-bold text-white mb-6 relative z-10">Ready to simplify your life?</h2>
           <Link to="/register" className="inline-block px-10 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-2xl text-lg transition-colors relative z-10">
             Get Started Now
           </Link>
        </div>
      </div>
    </div>
  );
};

export default HowItWorksPage;
