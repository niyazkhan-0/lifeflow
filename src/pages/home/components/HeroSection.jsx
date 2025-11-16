import { useNavigate } from 'react-router-dom';
import {
  FiHeart,
  FiUsers,
  FiShield,
  FiSmile,
  FiPlusSquare,
  FiMapPin
} from 'react-icons/fi';

export const HeroSection = () => {
  const navigate = useNavigate()

  return (

    <section className="bg-gray-50 dark:bg-gray-900 py-14 sm:py-18 lg:py-22">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        
        <div className="flex flex-col">


          <div className="
            flex items-center gap-2 
            bg-red-100 text-red-600 
            dark:bg-gray-800 dark:text-red-400
            px-4 py-2 rounded-full text-sm font-medium w-fit mb-6"
          >
            <FiHeart className="text-base" />
            <span>Join the Lifesaving Mission</span>
          </div>


          <h1 className="
            text-5xl sm:text-6xl font-extrabold leading-tight mb-6
            text-gray-900 dark:text-gray-100"
          >
            Donate Blood. <span className="text-red-600 dark:text-red-500">Save Lives.</span>
          </h1>


          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8 max-w-lg">
            Your 15 minutes can give someone a lifetime. Join thousands of donors making a difference every day.
          </p>


          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button onClick={() => navigate("/beDonor")} className="
              flex items-center justify-center gap-2 bg-red-600 text-white
              px-8 py-3 rounded-md font-semibold text-lg
              hover:bg-red-700 transition-colors duration-200 shadow-lg"
            >
              <FiPlusSquare />
              <span>Become a Donor</span>
            </button>
            <button onClick={() => navigate("/campsPage")} className="
              flex items-center justify-center gap-2 
              border border-gray-300 text-gray-800
              dark:border-gray-700 dark:text-gray-100
              px-8 py-3 rounded-md font-semibold text-lg
              hover:bg-gray-100 dark:hover:bg-gray-800 
              transition-colors duration-200"
            >
              <FiMapPin />
              <span>Find a Camp</span>
            </button>
          </div>


          <div className="grid grid-cols-3 gap-8">
            <div className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-bold text-red-600 dark:text-red-500 mb-1">12,543</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Active Donors</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-bold text-red-600 dark:text-red-500 mb-1">37,629</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Lives Saved</span>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl sm:text-4xl font-bold text-red-600 dark:text-red-500 mb-1">842</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Camps Organized</span>
            </div>
          </div>
        </div>


        <div className="flex flex-col items-center justify-center space-y-8 mt-12 lg:mt-0">


          <div className="
            relative w-40 h-40 flex items-center justify-center rounded-full
            bg-red-100 dark:bg-gray-800 shadow-xl overflow-hidden"
          >

            <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 opacity-80 rounded-full"></div>
            <div className="relative z-10 p-4">
              <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          </div>


          <div className="grid grid-cols-3 gap-6 w-full max-w-md">

            <div className="
              flex flex-col items-center p-4 
              bg-white dark:bg-gray-800 
              rounded-lg shadow-md hover:shadow-lg 
              dark:shadow-black/20 dark:border dark:border-gray-700/50
              transition-shadow duration-200"
            >
              <div className="bg-red-100 dark:bg-red-500/20 p-3 rounded-full mb-3">
                <FiUsers className="text-red-500 dark:text-red-400 text-2xl" />
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center">Easy Registration</span>
            </div>

            
            <div className="
              flex flex-col items-center p-4 
              bg-white dark:bg-gray-800 
              rounded-lg shadow-md hover:shadow-lg 
              dark:shadow-black/20 dark:border dark:border-gray-700/50
              transition-shadow duration-200"
            >
              <div className="bg-blue-100 dark:bg-blue-500/20 p-3 rounded-full mb-3">
                <FiShield className="text-blue-500 dark:text-blue-400 text-2xl" />
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center">Safe Process</span>
            </div>

            
            <div className="
              flex flex-col items-center p-4 
              bg-white dark:bg-gray-800 
              rounded-lg shadow-md hover:shadow-lg 
              dark:shadow-black/20 dark:border dark:border-gray-700/50
              transition-shadow duration-200"
            >
              <div className="bg-yellow-100 dark:bg-yellow-500/20 p-3 rounded-full mb-3">
                <FiSmile className="text-yellow-500 dark:text-yellow-400 text-2xl" />
              </div>
              <span className="text-sm font-medium text-gray-800 dark:text-gray-200 text-center">Save Lives</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

