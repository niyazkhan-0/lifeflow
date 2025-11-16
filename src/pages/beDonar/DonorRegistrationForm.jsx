import React, { useState, useEffect } from 'react';
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiHeart, FiCalendar,
  FiUsers, FiUserPlus, FiLoader, FiCheckCircle, FiGlobe,
  FiAlertCircle 
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { onAuthChange } from '../../services/authService'; 
import { getUserData } from '../../services/userService'; 
import { checkPhoneExists, createDonor } from '../../services/donorService'; 


const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const genders = ["Male", "Female", "Other", "Prefer not to say"];
const donationHistoryOptions = [
  "Never donated before",
  "Donated in the last 6 months",
  "Donated more than 6 months ago"
];

export const DonorRegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: '',
    bloodGroup: '',
    phone: '',
    email: '',
    address: '',
    city: '',    
    state: '',   
    pincode: '', 
    pastDonationHistory: 'Never donated before',
    confirmEligibility: false,
  });

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate= useNavigate()

  
  useEffect(() => {
    const unsubscribe = onAuthChange(async (user) => {
      if (user) {
        setUser(user);
        try {
          const userData = await getUserData(user.uid);
          if (userData) {
            
            setFormData(prev => ({
              ...prev,
              fullName: userData.fullName || '',
              age: userData.age || '',
              gender: userData.gender || '',
              bloodGroup: userData.bloodGroup || '',
              phone: userData.phone || '',
              email: userData.email || '',
              address: userData.address || '',
              city: userData.city || '',       
              state: userData.state || '',     
              pincode: userData.pincode || '', 
            }));
          }
        } catch (err) {
          console.error("Failed to fetch user data for pre-fill:", err);
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  
  const validateForm = () => {
    const { fullName, age, gender, bloodGroup, phone, email, address, city, state, pincode, confirmEligibility } = formData;

    if (!fullName || !age || !gender || !bloodGroup || !phone || !email || !address || !city || !state || !pincode) {
      setError("Please fill out all required fields.");
      return false;
    }
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 65) {
      setError("You must be between 18 and 65 years old to register.");
      return false;
    }
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }

    const pincodeRegex = /^[0-9]{6}$/;
    if (!pincodeRegex.test(pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return false;
    }

    
    if (!confirmEligibility) {
      setError("You must confirm your eligibility to register.");
      return false;
    }
    return true;
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); 

    if (!validateForm()) {
      return;
    }

    setFormLoading(true);

    try {
      const phoneExists = await checkPhoneExists(formData.phone);
      if (phoneExists) {
        toast.error("This phone number is already registered as a donor.");
        setFormLoading(false);
        return;
      }

      const donorData = {
        ...formData,
        age: parseInt(formData.age, 10),
        uid: user ? user.uid : null,
      };

      await createDonor(donorData);

      toast.success("Registration successful! You are now part of our lifesaver community.");
      navigate("/")
      setFormLoading(false);

    
      const baseForm = {
        fullName: '', age: '', gender: '', bloodGroup: '', phone: '',
        email: '', address: '', city: '', state: '', pincode: '',
        pastDonationHistory: 'Never donated before',
        confirmEligibility: false,
      };

      if (!user) {
        setFormData(baseForm);
      } else {
        
        setFormData(prev => ({
          ...prev,
          pastDonationHistory: 'Never donated before',
          confirmEligibility: false,
        }));
      }

    } catch (err) {
      setFormLoading(false);
      toast.error("Registration failed. Please try again later.");
      console.error(err);
    }
  };

  if (authLoading) {
    return (
      <div className="bg-white dark:bg-gray-900 py-16 sm:py-20 lg:py-24 flex items-center justify-center min-h-[400px]">
        <FiLoader className="animate-spin text-red-600 dark:text-red-400 text-5xl" />
      </div>
    );
  }

  return (
    <section className="bg-white dark:bg-gray-900 pb-16 sm:pb-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        
        <div className="
          mt-12 sm:mt-16 max-w-4xl mx-auto 
          bg-white dark:bg-gray-800 
          rounded-xl shadow-xl 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
            Registration Form
          </h2>

          
          {error && (
            <div className="mb-4 flex items-center gap-2 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-300 dark:border-red-700">
              <FiAlertCircle className="text-red-600 dark:text-red-400 flex-shrink-0" />
              <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
            </div>
          )}
          

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup icon={<FiUser />} name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
              <InputGroup icon={<FiCalendar />} type="number" name="age" placeholder="Age (18-65)" value={formData.age} onChange={handleChange} required />
              <SelectGroup icon={<FiUsers />} name="gender" value={formData.gender} onChange={handleChange} required>
                <option value="">Select Gender</option>
                {genders.map(g => <option key={g} value={g}>{g}</option>)}
              </SelectGroup>
              <SelectGroup icon={<FiHeart />} name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
                <option value="">Select Blood Group</option>
                {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
              </SelectGroup>
              <InputGroup icon={<FiPhone />} type="tel" name="phone" placeholder="10-Digit Phone Number" value={formData.phone} onChange={handleChange} required />
              <InputGroup icon={<FiMail />} type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
            </div>

            <TextareaGroup icon={<FiMapPin />} name="address" placeholder="House No, Road, Colony" value={formData.address} onChange={handleChange} rows="2" required />

            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputGroup
                icon={<FiGlobe />}
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />
              <InputGroup
                icon={<FiGlobe />}
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                required
              />
              <InputGroup
                icon={<FiMapPin />}
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
                maxLength="6"
              />
            </div>
            

            <SelectGroup icon={<FiCheckCircle />} name="pastDonationHistory" value={formData.pastDonationHistory} onChange={handleChange} required>
              {donationHistoryOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </SelectGroup>

            
            <div className="relative flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="confirmEligibility"
                  name="confirmEligibility"
                  type="checkbox"
                  checked={formData.confirmEligibility}
                  onChange={handleChange}
                  className="
                    h-4 w-4 text-red-600 border-gray-300 dark:border-gray-600 
                    dark:bg-gray-700 rounded 
                    focus:ring-red-500
                  "
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="confirmEligibility" className="text-gray-700 dark:text-gray-300">
                  I confirm that I have read the eligibility criteria and declare that I am in good health, free from any contagious diseases, and meet all the requirements to donate blood.
                </label>
              </div>
            </div>

            
            <button
              type="submit"
              disabled={formLoading}
              className="
                w-full flex justify-center items-center gap-2 
                bg-red-600 dark:bg-red-500 text-white font-semibold 
                py-3 px-4 rounded-md 
                hover:bg-red-700 dark:hover:bg-red-600 
                transition-colors duration-200
                disabled:bg-gray-400 dark:disabled:bg-gray-600
              "
            >
              {formLoading ? <FiLoader className="animate-spin" /> : <FiUserPlus />}
              <span>{formLoading ? 'Submitting...' : 'Register as Donor'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};


const InputGroup = ({ icon, ...props }) => (
  <div className="relative">
    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </span>
    <input
      {...props}
      className="w-full pl-10 pr-3 py-3 text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
    />
  </div>
);

const TextareaGroup = ({ icon, ...props }) => (
  <div className="relative">
    <span className="absolute top-3.5 left-0 pl-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </span>
    <textarea
      {...props}
      className="w-full pl-10 pr-3 py-3 text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
    />
  </div>
);

const SelectGroup = ({ icon, children, ...props }) => (
  <div className="relative">
    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 dark:text-gray-500 z-10 pointer-events-none">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </span>
    <select
      {...props}
      className="appearance-none w-full pl-10 pr-10 py-3 text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
    >
      {children}
    </select>
    <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
    </span>
  </div>
);