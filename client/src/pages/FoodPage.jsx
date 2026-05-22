import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Clock, Bike, Leaf } from 'lucide-react';

const mockRestaurants = [
  { _id: '1', name: 'Spicy Delight', cuisines: ['Indian', 'Chinese'], rating: 4.5, isOpen: true, avgDeliveryTime: 25, isVeg: false, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80' },
  { _id: '2', name: 'Green Bowl', cuisines: ['Healthy', 'Salads'], rating: 4.8, isOpen: true, avgDeliveryTime: 15, isVeg: true, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80' },
  { _id: '3', name: 'Burger Joint', cuisines: ['American', 'Fast Food'], rating: 4.2, isOpen: false, avgDeliveryTime: 35, isVeg: false, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80' },
];

const FoodPage = () => {
  const [restaurants, setRestaurants] = useState(mockRestaurants);
  const [vegOnly, setVegOnly] = useState(false);

  const filteredRestaurants = vegOnly ? restaurants.filter(r => r.isVeg) : restaurants;

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-display font-extrabold mb-3">Food Delivery in <span className="text-primary-600">10 Minutes</span></h1>
          <p className="text-gray-600 text-lg">Top restaurants, delivered at lightning speed.</p>
        </div>
        
        <div className="mt-6 md:mt-0">
          <button 
            onClick={() => setVegOnly(!vegOnly)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold transition-colors ${vegOnly ? 'bg-green-100 text-green-700 border-2 border-green-500' : 'bg-white text-gray-600 border-2 border-gray-200'}`}
          >
            <Leaf className={`w-5 h-5 ${vegOnly ? 'text-green-600' : 'text-gray-400'}`} />
            Veg Only
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRestaurants.map((restaurant, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={restaurant._id} 
            className={`bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-all group ${!restaurant.isOpen ? 'opacity-60 grayscale' : ''}`}
          >
            <div className="relative h-48 overflow-hidden">
              <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {!restaurant.isOpen && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold">Currently Closed</span>
                </div>
              )}
              {restaurant.avgDeliveryTime <= 20 && restaurant.isOpen && (
                 <div className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
                   <Bike className="w-3 h-3" /> Fastest Delivery
                 </div>
              )}
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{restaurant.name}</h3>
                <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-lg font-bold text-sm">
                  <Star className="w-4 h-4 fill-current" /> {restaurant.rating}
                </div>
              </div>
              
              <p className="text-gray-500 mb-4">{restaurant.cuisines.join(', ')}</p>
              
              <div className="flex items-center justify-between text-gray-700 text-sm font-medium border-t border-gray-100 pt-4">
                <div className="flex items-center gap-1"><Clock className="w-4 h-4 text-gray-400" /> {restaurant.avgDeliveryTime} mins</div>
                {restaurant.isVeg && <div className="flex items-center gap-1 text-green-600"><Leaf className="w-4 h-4" /> Pure Veg</div>}
              </div>

              {restaurant.isOpen && (
                <Link to={`/food/${restaurant._id}`} className="block w-full text-center mt-6 py-3 bg-gray-50 hover:bg-primary-50 text-primary-600 font-bold rounded-xl transition-colors">
                  View Menu
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FoodPage;
