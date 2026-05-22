import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Clock, MapPin, CheckCircle2 } from 'lucide-react';

const WorkerProfile = () => {
  const { id } = useParams();
  
  // Mock data for demo
  const worker = {
    _id: id,
    user: { name: 'Raj Kumar', phone: '+91 9876543210' },
    profession: 'Plumber',
    rating: 4.8,
    numReviews: 124,
    hourlyRate: 400,
    bio: 'Professional plumber with over 10 years of experience in fixing residential and commercial plumbing issues.',
    skills: ['Pipe Fitting', 'Water Heater Repair', 'Leak Detection', 'Drain Cleaning'],
    location: { city: 'Mumbai' },
    isVerified: true,
    completedJobs: 342,
  };

  return (
    <div className="pt-24 pb-20 px-6 max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100/50 mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-32 h-32 bg-gray-200 rounded-3xl overflow-hidden shrink-0">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${worker.user.name}`} alt={worker.user.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-grow">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-display font-extrabold flex items-center gap-2 mb-1">
                  {worker.user.name}
                  {worker.isVerified && <ShieldCheck className="w-6 h-6 text-green-500" />}
                </h1>
                <p className="text-xl text-primary-600 font-medium mb-4">{worker.profession}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-extrabold text-gray-900 mb-1">₹{worker.hourlyRate}<span className="text-lg text-gray-500 font-normal">/hr</span></div>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2 text-gray-700">
                <Star className="w-5 h-5 text-yellow-500 fill-current" /> 
                <span className="font-bold">{worker.rating}</span> ({worker.numReviews} reviews)
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-blue-500" /> 
                <span className="font-bold">{worker.completedJobs}</span> jobs completed
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <MapPin className="w-5 h-5 text-red-500" /> 
                <span>{worker.location.city}</span>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">
              {worker.bio}
            </p>

            <div className="mb-8">
              <h3 className="font-bold mb-3">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {worker.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <Link to={`/book/${worker._id}`} className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-10 py-4 bg-primary-600 text-white rounded-2xl font-bold text-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30">
              <Clock className="w-5 h-5" />
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
