import { motion } from 'framer-motion';
import { ArrowRight, Wrench, ChefHat, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="w-full overflow-hidden pt-20">
      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 flex flex-col items-center justify-center min-h-[85vh] bg-gradient-to-b from-primary-50 to-white">
        
        {/* Background decorative elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-secondary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-100 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-gray-700">The Everything Platform</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-gray-900"
          >
            Home Services + Food Delivery. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">
              Done in Minutes.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl"
          >
            Need a plumber right now? Craving sushi? QuickFix connects you with verified professionals and top restaurants instantly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link to="/services" className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold text-lg overflow-hidden transition-all hover:shadow-xl hover:shadow-gray-900/20 active:scale-95">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Wrench className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Book a Service</span>
            </Link>
            
            <Link to="/food" className="group flex items-center justify-center gap-3 px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 hover:border-primary-100 rounded-2xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-primary-100 active:scale-95">
              <ChefHat className="w-5 h-5 text-primary-600" />
              <span>Order Food</span>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.8 }}
             className="mt-16 flex items-center gap-8 text-sm font-medium text-gray-500"
          >
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-green-500"/> Verified Workers</div>
            <div className="flex items-center gap-2"><Zap className="w-5 h-5 text-yellow-500"/> 10-Min Food Delivery</div>
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Why choose QuickFix?</h2>
            <p className="text-gray-600 text-lg">One app for all your daily needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             {/* Feature 1 */}
             <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 border border-transparent hover:border-gray-100 group">
                <div className="w-14 h-14 rounded-2xl bg-primary-100 text-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">Secure OTP Verification</h3>
                <p className="text-gray-600">Every job completion requires your secure 4-digit OTP. No fake completions, ever.</p>
             </div>

             {/* Feature 2 */}
             <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 border border-transparent hover:border-gray-100 group">
                <div className="w-14 h-14 rounded-2xl bg-secondary-100 text-secondary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">Real-Time Tracking</h3>
                <p className="text-gray-600">Watch your delivery driver or worker arrive on the map in real-time. No more guessing.</p>
             </div>

             {/* Feature 3 */}
             <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 border border-transparent hover:border-gray-100 group">
                <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">Dynamic & Fair Pricing</h3>
                <p className="text-gray-600">Transparent pricing algorithms mean you know exactly what you pay before you book.</p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
