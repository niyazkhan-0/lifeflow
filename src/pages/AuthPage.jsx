import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiUser, FiMail, FiLock, FiLogIn, FiUserPlus, FiPhone, FiMapPin,
  FiHeart, FiCalendar, FiUsers, FiAlertCircle, FiPlusSquare, FiLoader,
  FiEye, FiEyeOff, FiGlobe // Added FiGlobe for location
} from 'react-icons/fi';

// Import your services
import { signInWithEmail, signUpWithEmail } from '../services/authService'; // Adjust path
import { saveUserData } from '../services/userService'; // Adjust path
import { UseTitle } from './../components';

// Define bloodGroups and genders in one place
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const genders = ["Male", "Female"];

export const AuthPage = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    fullName: '',
    gender: '',
    age: '',
    bloodGroup: '',
    phone: '',
    address: '',
    city: '',    // <-- NEW
    state: '',   // <-- NEW
    pincode: ''  // <-- NEW
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error on change
  };

  // --- Validation Function ---
  const validateSignUp = () => {
    // ... (existing password, age, phone checks)
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return false;
    }
    const ageNum = parseInt(formData.age, 10);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 65) {
      setError("You must be between 18 and 65 years old to register.");
      return false;
    }
    const phoneRegex = /^[0-9]{10}$/; // Simple 10-digit check
    if (!phoneRegex.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return false;
    }

    // --- NEW VALIDATIONS ---
    const pincodeRegex = /^[0-9]{6}$/; // 6-digit pincode
    if (!pincodeRegex.test(formData.pincode)) {
      setError("Please enter a valid 6-digit pincode.");
      return false;
    }
    if (!formData.fullName || !formData.gender || !formData.bloodGroup || !formData.address || !formData.city || !formData.state) {
      setError("Please fill out all required fields.");
      return false;
    }
    // --- END NEW VALIDATIONS ---

    return true;
  };

  // --- Auth Handlers ---
  const handleLogin = async (e) => {
    // ... (existing login logic)
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const userCredential = await signInWithEmail(formData.email, formData.password);
      const user = userCredential.user;

      localStorage.setItem('uid', user.uid);
      console.log('User logged in:', user.uid);
      setLoading(false);
      navigate('/');
    } catch (err) {
      setLoading(false);
      if (err.code === 'auth/invalid-credential') {
        setError('Invalid email or password. Please try again.');
      } else {
        setError('Failed to login. Please try again later.');
      }
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!validateSignUp()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Step 1: Create user in Firebase Auth
      const userCredential = await signUpWithEmail(formData.email, formData.password);
      const user = userCredential.user;

      // Step 2: Prepare user data for Firestore (with new fields)
      const userData = {
        fullName: formData.fullName,
        email: formData.email,
        age: parseInt(formData.age, 10),
        gender: formData.gender,
        bloodGroup: formData.bloodGroup,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,       // <-- NEW
        state: formData.state,     // <-- NEW
        pincode: formData.pincode, // <-- NEW
      };

      // Step 3: Save user data to Firestore
      await saveUserData(user.uid, userData);

      localStorage.setItem('uid', user.uid);
      console.log('User signed up and data saved:', user.uid);
      setLoading(false);
      navigate('/');
    } catch (err) {
      setLoading(false);
      if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered. Please log in.');
      } else {
        setError('Failed to sign up. Please try again.');
      }
    }
  };

  // --- UI Handlers ---
  const toggleView = () => {
    setIsLoginView(!isLoginView);
    setError('');

    // Reset the entire form data object
    setFormData({
      email: '', password: '', confirmPassword: '',
      fullName: '', gender: '', age: '',
      bloodGroup: '', phone: '', address: '',
      city: '', state: '', pincode: '' // <-- NEW
    });
    // Reset password visibility state (as separate calls)
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4 py-12">
      <UseTitle title={"User Authentication"}/>
      <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 md:p-12">

        {/* Brand Logo (Unchanged) */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <FiPlusSquare className="text-red-600 dark:text-red-500 text-4xl" />
          <div className="flex flex-col leading-tight">
            <strong className="text-2xl font-bold text-red-600 dark:text-red-500">
              LifeFlow
            </strong>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              Blood Donation Network
            </span>
          </div>
        </div>

        {/* Header (Unchanged) */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {isLoginView ? 'Welcome Back!' : 'Create Your Account'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {isLoginView ? 'Sign in to continue your lifesaving journey.' : 'Join us to make a difference.'}
          </p>
        </div>

        {/* Error Message (Unchanged) */}
        {error && (
          <div className="mb-4 flex items-center gap-2 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-300 dark:border-red-700">
            <FiAlertCircle className="text-red-600 dark:text-red-400 flex-shrink-0" />
            <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
          </div>
        )}

        {/* --- Form --- */}
        <form onSubmit={isLoginView ? handleLogin : handleSignUp} className="space-y-5">
          {/* Email and Password (Unchanged) */}
          <InputGroup
            icon={<FiMail />}
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <InputGroup
            icon={<FiLock />}
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            endIcon={
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            }
          />

          {/* --- Fields for Sign Up ONLY --- */}
          {!isLoginView && (
            <>
              <InputGroup
                icon={<FiLock />}
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                endIcon={
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                }
              />
              <hr className="dark:border-gray-700" />

              <InputGroup
                icon={<FiUser />}
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <SelectGroup icon={<FiUsers />} name="gender" value={formData.gender} onChange={handleChange} required>
                  <option value="">Select Gender</option>
                  {genders.map(g => <option key={g} value={g}>{g}</option>)}
                </SelectGroup>

                <InputGroup icon={<FiCalendar />} type="number" name="age" placeholder="Age (18-65)" value={formData.age} onChange={handleChange} required min="18" max="65" />

                <SelectGroup icon={<FiHeart />} name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>
                  <option value="">Select Blood Group</option>
                  {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </SelectGroup>

                <InputGroup icon={<FiPhone />} type="tel" name="phone" placeholder="10-Digit Phone" value={formData.phone} onChange={handleChange} required />
              </div>

              <InputGroup
                icon={<FiMapPin />}
                type="text"
                name="address"
                placeholder="House No, Road, Colony"
                value={formData.address}
                onChange={handleChange}
                required
              />

              {/* --- NEW LOCATION FIELDS --- */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
              {/* --- END NEW FIELDS --- */}
            </>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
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
            {loading ? (
              <FiLoader className="animate-spin" />
            ) : isLoginView ? (
              <FiLogIn />
            ) : (
              <FiUserPlus />
            )}
            <span>{loading ? 'Please wait...' : (isLoginView ? 'Login' : 'Sign Up')}</span>
          </button>
        </form>

        {/* --- Toggle Button --- */}
        <div className="mt-6 text-center">
          <button
            onClick={toggleView}
            type="button" // Important for forms
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 focus:outline-none"
          >
            {isLoginView ? (
              <>
                Don't have an account? <span className="font-semibold underline">Sign Up</span>
              </>
            ) : (
              <>
                Already have an account? <span className="font-semibold underline">Login</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Reusable Input Components ---

const InputGroup = ({ icon, endIcon, ...props }) => (
  <div className="relative">
    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </span>
    <input
      {...props}
      className="
        w-full pl-10 pr-10 py-3 
        text-gray-800 dark:text-gray-200 
        bg-gray-100 dark:bg-gray-700 
        border border-gray-200 dark:border-gray-600 
        rounded-md focus:outline-none 
        focus:ring-2 focus:ring-red-500 
        focus:border-transparent
      "
    />
    {endIcon && (
      <span className="absolute inset-y-0 right-0 pr-3 flex items-center">
        {endIcon}
      </span>
    )}
  </div>
);

const SelectGroup = ({ icon, children, ...props }) => (
  <div className="relative">
    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 dark:text-gray-500 z-10 pointer-events-none">
      {React.cloneElement(icon, { className: 'w-5 h-5' })}
    </span>
    <select
      {...props}
      className="
        appearance-none w-full pl-10 pr-10 py-3 
        text-gray-800 dark:text-gray-200 
        bg-gray-100 dark:bg-gray-700 
        border border-gray-200 dark:border-gray-600 
        rounded-md focus:outline-none 
        focus:ring-2 focus:ring-red-500 
        focus:border-transparent
      "
    >
      {children}
    </select>
    <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
    </span>
  </div>
);