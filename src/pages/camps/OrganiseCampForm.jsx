import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiPlusSquare, FiMapPin, FiCalendar, FiClock, FiCheckCircle, 
  FiAlertCircle, FiLoader, FiLock, FiLogIn
} from 'react-icons/fi';
import { createCamp } from '../../services/campService';
import { onAuthChange } from '../../services/authService';


const parseTime = (timeStr) => {
  if (!timeStr) return null;
  const formattedTimeStr = timeStr.replace(/\s/g, '').toLowerCase();
  let [time, modifier] = ["", ""];
  if (formattedTimeStr.includes('am')) {
    time = formattedTimeStr.replace('am', '');
    modifier = 'am';
  } else if (formattedTimeStr.includes('pm')) {
    time = formattedTimeStr.replace('pm', '');
    modifier = 'pm';
  } else {
    time = formattedTimeStr; 
  }
  let [hours, minutes] = time.split(':');
  if (!minutes) minutes = "00";
  let hoursInt = parseInt(hours, 10);
  if (isNaN(hoursInt)) return null;
  if (modifier === 'am' && hoursInt === 12) hoursInt = 0; 
  if (modifier === 'pm' && hoursInt !== 12) hoursInt += 12;
  return `${String(hoursInt).padStart(2, '0')}:${minutes.padStart(2, '0')}`;
};


export const OrganiseCampForm = () => {
  const [formData, setFormData] = useState({
    venue: '',
    address: '',
    date: '', 
    startTime: '', 
    endTime: '', 
  });
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false); 
  
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true); 
  
  const navigate = useNavigate();

  
  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    
    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  
  const validateForm = () => {
    const { venue, address, date, startTime, endTime } = formData;

    
    if (!venue || !address || !date || !startTime || !endTime) {
      setError("Please fill out all fields.");
      return false;
    }

    
    const today = new Date();
    const campDate = new Date(date);
    today.setHours(0, 0, 0, 0); 
    
    if (campDate <= today) { 
      setError("Camp date must be in the future. Past and present dates are not allowed.");
      return false;
    }
    

    const timeRegex = /^(0?[1-9]|1[0-2])(:[0-5][0-9])?\s*(am|pm)$/i;
    if (!timeRegex.test(startTime)) {
      setError("Invalid start time. Please use a format like '9 am' or '10:30 am'.");
      return false;
    }
    if (!timeRegex.test(endTime)) {
      setError("Invalid end time. Please use a format like '5 pm' or '6:30 pm'.");
      return false;
    }

    const startTime24 = parseTime(startTime);
    const endTime24 = parseTime(endTime);
    if (!startTime24 || !endTime24) {
      setError("Invalid time format."); 
      return false;
    }
    if (startTime24 >= endTime24) {
      setError("End time must be after start time.");
      return false;
    }
    
    return true; 
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return; 
    }
    
    setLoading(true);

    try {
      const dateObj = new Date(formData.date + 'T00:00:00'); 
      const formattedDate = dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }); 

      const campData = {
        venue: formData.venue,
        address: formData.address,
        date: formattedDate,
        startTime: formData.startTime.toLowerCase(),
        endTime: formData.endTime.toLowerCase(),
      };

      await createCamp(campData);

      setSuccess("Camp successfully organized! It will now be visible to donors.");
      setFormData({ 
        venue: '', address: '', date: '', startTime: '', endTime: '',
      });
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError("Failed to organize camp. Please try again later.");
      console.error(err);
    }
  };
  

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <FiLoader className="animate-spin text-red-600 dark:text-red-400 text-5xl" />
      </div>
    );
  }

  
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const minDateString = tomorrow.toISOString().split('T')[0];
  

  return (
    <div className=" bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 py-12">
      
      
      <div className="relative w-full max-w-2xl">
      
        
        {!user && (
          <div className="absolute inset-0 z-10 bg-white/70 dark:bg-gray-800/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg p-8">
            <FiLock className="text-5xl text-red-600 dark:text-red-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Please Log In
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 text-center">
              You must be logged in to organize a new camp.
            </p>
            <button
              onClick={() => navigate('/login&signup')}
              className="
                flex items-center justify-center gap-2 
                bg-red-600 text-white font-semibold 
                py-3 px-6 rounded-md 
                hover:bg-red-700 
                transition-colors duration-200
              "
            >
              <FiLogIn />
              <span>Login / Sign Up</span>
            </button>
          </div>
        )}

        
        <fieldset 
          disabled={!user} 
          className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 md:p-12"
        >
          
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <FiPlusSquare className="text-red-600 dark:text-red-500 text-4xl" />
              <strong className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Organise a Camp
              </strong>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Fill out the details below to schedule a new blood donation camp.
            </p>
          </div>

          
          {error && (
            <div className="mb-4 flex items-center gap-2 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-300 dark:border-red-700">
              <FiAlertCircle className="text-red-600 dark:text-red-400 flex-shrink-0" />
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-4 flex items-center gap-2 bg-green-100 dark:bg-green-900/50 p-3 rounded-md border border-green-300 dark:border-green-700">
              <FiCheckCircle className="text-green-600 dark:text-green-400 flex-shrink-0" />
              <p className="text-green-700 dark:text-green-300 text-sm">{success}</p>
            </div>
          )}

          
          <form onSubmit={handleSubmit} className="space-y-6">
            <InputGroup 
              icon={<FiPlusSquare />}
              type="text" 
              name="venue" 
              placeholder="Venue Name (e.g., Don Bosco College)" 
              value={formData.venue}
              onChange={handleChange}
              required
            />
            <InputGroup 
              icon={<FiMapPin />}
              type="text" 
              name="address" 
              placeholder="Full Address (e.g., MG road, Panjim, Goa)" 
              value={formData.address}
              onChange={handleChange}
              required
            />
            
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="sm:col-span-1">
                <InputGroup 
                  icon={<FiCalendar />}
                  type="date" 
                  name="date" 
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={minDateString} 
                />
              </div>
              <div className="sm:col-span-1">
                <InputGroup 
                  icon={<FiClock />}
                  type="text" 
                  name="startTime" 
                  placeholder="Start Time (e.g., 10 am)"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="sm:col-span-1">
                <InputGroup 
                  icon={<FiClock />}
                  type="text" 
                  name="endTime" 
                  placeholder="End Time (e.g., 5 pm)"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            
            <button 
              type="submit" 
              disabled={loading || !user} 
              className="
                w-full flex justify-center items-center gap-2 
                bg-red-600 dark:bg-red-500 text-white font-semibold 
                py-3 px-4 rounded-md 
                hover:bg-red-700 dark:hover:bg-red-600 
                transition-colors duration-200
                disabled:bg-gray-400 dark:disabled:bg-gray-600
                focus:outline-none focus:ring-2 focus:ring-offset-2 
                focus:ring-red-500 dark:focus:ring-offset-gray-800
              "
            >
              {loading ? <FiLoader className="animate-spin" /> : <FiCheckCircle />}
              <span>{loading ? 'Submitting...' : 'Organise Camp'}</span>
            </button>
          </form>
        </fieldset>
      </div>
    </div>
  );
};


const InputGroup = ({ icon, ...props }) => (
  <div className="relative">
    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </span>
    <input 
      {...props}
      className={`
        w-full pl-10 pr-3 py-3 
        text-gray-800 dark:text-gray-200 
        bg-gray-100 dark:bg-gray-700 
        border border-gray-200 dark:border-gray-600 
        rounded-md focus:outline-none 
        focus:ring-2 focus:ring-red-500 
        focus:border-transparent
        ${props.type === 'date' && 'text-gray-500 dark:text-gray-400'}
        disabled:opacity-50 disabled:cursor-not-allowed
      `}
    />
  </div>
);