import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiPhone, FiMail, FiMapPin, FiSend, 
  FiLoader, FiCheckCircle, FiAlertCircle 
} from 'react-icons/fi';
import { saveMessage } from '../../../services/messageService'; // Adjust path

// Define the animation (same as before)
const fadeInAnimation = {
  initial: {
    opacity: 0,
    y: 50,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.68, -0.6, 0.32, 1.6],
    },
  },
  viewport: {
    once: true,
    amount: 0.3,
  },
};

export const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    const { name, email, message } = formData;
    if (!name || !email || !message) {
      setError('Please fill out all fields.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await saveMessage(formData);
      setSuccess('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' }); // Clear form
    } catch (err) {
      setError('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      initial={fadeInAnimation.initial}
      whileInView={fadeInAnimation.whileInView}
      viewport={fadeInAnimation.viewport}
      className="bg-gray-50 dark:bg-gray-900 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="
          bg-white dark:bg-gray-800 
          rounded-xl shadow-xl 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
            Contact Us
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Column 1: Get in Touch */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Get in Touch
              </h3>
              
              {/* Phone */}
              <a 
                href="tel:+918275097876" 
                className="
                  flex items-start gap-4 p-5 
                  bg-gray-50 dark:bg-gray-700/50 
                  rounded-lg hover:shadow-md transition-shadow
                  group
                "
              >
                <FiPhone className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-red-600 dark:group-hover:text-red-400">Phone</h4>
                  <p className="text-gray-600 dark:text-gray-300">+91 8275 097 876</p>
                </div>
              </a>
              
              {/* Email */}
              <a 
                href="mailto:info@lifeflow.org" 
                className="
                  flex items-start gap-4 p-5 
                  bg-gray-50 dark:bg-gray-700/50 
                  rounded-lg hover:shadow-md transition-shadow
                  group
                "
              >
                <FiMail className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-red-600 dark:group-hover:text-red-400">Email</h4>
                  <p className="text-gray-600 dark:text-gray-300">info@lifeflow.org</p>
                </div>
              </a>

              {/* Address */}
              <a 
                href="https://www.google.com/maps/search/?api=1&query=123+Healthcare+Ave,+Medical+District,+City" 
                target="_blank" 
                rel="noopener noreferrer"
                className="
                  flex items-start gap-4 p-5 
                  bg-gray-50 dark:bg-gray-700/50 
                  rounded-lg hover:shadow-md transition-shadow
                  group
                "
              >
                <FiMapPin className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-red-600 dark:group-hover:text-red-400">Office Location</h4>
                  <p className="text-gray-600 dark:text-gray-300">123 Healthcare Ave, Medical District, City, State 12345</p>
                </div>
              </a>
            </div>

            {/* Column 2: Send a Message */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Send us a Message
              </h3>

              {/* Notifications */}
              {error && (
                <div className="flex items-center gap-2 bg-red-100 dark:bg-red-900/50 p-3 rounded-md border border-red-300 dark:border-red-700">
                  <FiAlertCircle className="text-red-600 dark:text-red-400 flex-shrink-0" />
                  <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
                </div>
              )}
              {success && (
                <div className="flex items-center gap-2 bg-green-100 dark:bg-green-900/50 p-3 rounded-md border border-green-300 dark:border-green-700">
                  <FiCheckCircle className="text-green-600 dark:text-green-400 flex-shrink-0" />
                  <p className="text-green-700 dark:text-green-300 text-sm">{success}</p>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input 
                  name="name" 
                  placeholder="Your Name" 
                  value={formData.name} 
                  onChange={handleChange} 
                />
                <Input 
                  name="email" 
                  type="email" 
                  placeholder="Your Email" 
                  value={formData.email} 
                  onChange={handleChange} 
                />
                <Textarea 
                  name="message" 
                  placeholder="Your Message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  rows="6"
                />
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
                  "
                >
                  {loading ? <FiLoader className="animate-spin" /> : <FiSend />}
                  <span>{loading ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </motion.section>
  );
};

// --- Reusable Form Input Components ---
const Input = (props) => (
  <input 
    {...props}
    className="
      w-full px-4 py-3 
      text-gray-800 dark:text-gray-200 
      bg-gray-100 dark:bg-gray-700 
      border border-gray-200 dark:border-gray-600 
      rounded-md focus:outline-none 
      focus:ring-2 focus:ring-red-500 
      focus:border-transparent
    "
  />
);

const Textarea = (props) => (
  <textarea 
    {...props}
    className="
      w-full px-4 py-3 
      text-gray-800 dark:text-gray-200 
      bg-gray-100 dark:bg-gray-700 
      border border-gray-200 dark:border-gray-600 
      rounded-md focus:outline-none 
      focus:ring-2 focus:ring-red-500 
      focus:border-transparent
      resize-none
    "
  />
);