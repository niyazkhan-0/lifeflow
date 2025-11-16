import { useState, useEffect } from 'react';
import { FiCalendar, FiMapPin, FiUsers, FiLoader } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { registerForCamp, unregisterFromCamp } from '../../services/campService'; 


export const CampCard = ({ camp, category, user }) => {
  const navigate = useNavigate();
  const [isRegistered, setIsRegistered] = useState(false);
  const [donorCount, setDonorCount] = useState(0);
  const [loading, setLoading] = useState(false);

  
  const safeCamp = {
    name: "Unnamed Camp",
    date: "Date TBD",
    time: "Time TBD",
    location: "Location TBD",
    donorsRegistered: [], 
    ...camp 
  };
  
  
  useEffect(() => {
    if (user && safeCamp.donorsRegistered) {
      setIsRegistered(safeCamp.donorsRegistered.includes(user.uid));
    } else {
      setIsRegistered(false);
    }
    setDonorCount(safeCamp.donorsRegistered.length); 
  }, [user, safeCamp.donorsRegistered, safeCamp.donors]);

  
  const handleRegisterClick = async () => {
    
    const campId = safeCamp.id; 
    
    if (!user) {
      navigate('/login&signup');
      return;
    }
    if (!campId) {
      console.error("No camp ID provided.");
      return;
    }

    setLoading(true);
    try {
      if (isRegistered) {
        
        await unregisterFromCamp(campId, user.uid);
        setIsRegistered(false);
        setDonorCount(prev => prev - 1); 
      } else {
        
        await registerForCamp(campId, user.uid);
        setIsRegistered(true);
        setDonorCount(prev => prev + 1);
      }
    } catch (error) {
      console.error("Failed to update registration:", error);
      
    } finally {
      setLoading(false);
    }
  };

  
  const showButton = category === 'Ongoing' || category === 'Upcoming';

  return (
    <div className="
      flex-shrink-0 
      w-[90vw] max-w-sm sm:w-full 
      bg-white dark:bg-gray-800 
      shadow-md dark:shadow-black/20 
      rounded-lg p-5 border dark:border-gray-700/50
    ">
      
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm font-medium">
          <FiCalendar />
          <span>{safeCamp.date}</span>
        </div>
        <span className="bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full">
          {safeCamp.time}
        </span>
      </div>

      
      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 truncate" title={safeCamp.name}>
        {safeCamp.name}
      </h3>

      
      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4 truncate">
        <FiMapPin className="flex-shrink-0" />
        <span className="truncate" title={safeCamp.location}>{safeCamp.location}</span>
      </div>

      
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
          <FiUsers />
          
          <span>{donorCount} donors registered</span>
        </div>
        
        
        {showButton && (
          <button 
            onClick={handleRegisterClick}
            disabled={loading} 
            className={`
              font-medium px-5 py-2 rounded-md
              transition-colors duration-200
              flex items-center justify-center min-w-[120px]
              ${
                !user
                  ? 'bg-green-300 dark:bg-green-800 text-green-900 dark:text-gray-300 cursor-not-allowed'
                  : isRegistered
                  ? 'bg-blue-300 hover:bg-blue-400 text-blue-900' 
                  : 'bg-red-600 hover:bg-red-700 text-white' 
              }
              ${loading ? 'opacity-70' : ''}
            `}
          >
            {loading ? (
              <FiLoader className="animate-spin" />
            ) : !user ? (
              'Login to Register' 
            ) : isRegistered ? (
              'Unregister' 
            ) : (
              'Register Now'
            )}
          </button>
        )}
      </div>
    </div>
  );
};
