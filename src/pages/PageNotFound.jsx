
import { FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { UseTitle } from './../components/UseTitle';

export const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="
      flex items-center justify-center min-h-screen 
      bg-gray-100 dark:bg-gray-900 
      text-gray-900 dark:text-gray-100 
      p-4 sm:p-6
    ">
      <UseTitle title="Page Not Found" />

      <div className="
        text-center 
        bg-white dark:bg-gray-800 
        rounded-xl shadow-2xl 
        p-8 sm:p-12 md:p-16 
        max-w-xl w-full
        border border-gray-200 dark:border-gray-700
      ">
        {/* Pulsating Caution Icon */}
        <div className="flex justify-center mb-8">
          <FiAlertTriangle
            className="
              w-24 h-24 
              text-red-500 dark:text-red-400 
              animate-pulse-heart /* Custom animation */
            "
          />
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-red-600 dark:text-red-400">
          404
        </h1>
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <button
          onClick={() => navigate('/')}
          className="
            inline-flex items-center gap-2 
            bg-red-600 hover:bg-red-700 
            dark:bg-red-500 dark:hover:bg-red-600 
            text-white font-semibold 
            py-3 px-6 rounded-lg 
            transition-colors duration-200 
            focus:outline-none focus:ring-2 focus:ring-red-400
          "
        >
          <FiArrowLeft className="w-5 h-5" />
          Go to Homepage
        </button>
      </div>

      
      <style>{`
        @keyframes pulse-heart {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }
        .animate-pulse-heart {
          animation: pulse-heart 1.5s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};
