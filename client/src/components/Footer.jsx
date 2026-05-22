const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-display font-bold text-3xl tracking-tight mb-4">Quick<span className="text-primary-500">Fix</span></h2>
          <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
            One platform for everything you need. From fixing a leaky pipe to delivering your favorite meal in 10 minutes.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-4">Services</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-primary-400 transition-colors">Home Repairs</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Cleaning</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Food Delivery</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Grocery Run</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-4">Company</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#" className="hover:text-primary-400 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Become a Worker</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Partner Restaurant</a></li>
            <li><a href="#" className="hover:text-primary-400 transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} QuickFix Inc. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
