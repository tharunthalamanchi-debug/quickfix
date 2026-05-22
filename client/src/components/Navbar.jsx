import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, ChefHat, UserCircle } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 glass-panel border-b-0 border-white/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
            <Wrench className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight text-gray-900">Quick<span className="text-primary-600">Fix</span></span>
        </Link>
        
        <div className="hidden md:flex gap-8 items-center font-medium text-gray-600">
          <Link to="/services" className="hover:text-primary-600 transition-colors">Home Services</Link>
          <Link to="/food" className="hover:text-primary-600 transition-colors">Food Delivery</Link>
          <Link to="/how-it-works" className="hover:text-primary-600 transition-colors">How it Works</Link>
        </div>

        <div className="flex gap-4 items-center">
          <Link to="/login" className="hidden md:block font-semibold text-gray-700 hover:text-primary-600 transition-colors">
            Login
          </Link>
          <Link to="/register" className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-full font-semibold transition-all shadow-md shadow-gray-900/20 active:scale-95">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
