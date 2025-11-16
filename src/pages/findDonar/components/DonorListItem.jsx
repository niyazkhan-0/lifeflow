import { FiHeart, FiMapPin, FiPhone } from 'react-icons/fi';

export const DonorListItem = ({ donor }) => {
  const safeDonor = {
    fullName: "Registered Donor",
    bloodGroup: "N/A",
    phone: "0000000000",
    city: "Unknown", 
    state: "Location",  
    ...donor
  };

  
  const colors = [
    'bg-red-200 text-red-700', 'bg-blue-200 text-blue-700',
    'bg-yellow-200 text-yellow-700', 'bg-green-200 text-green-700',
    'bg-purple-200 text-purple-700', 'bg-pink-200 text-pink-700'
  ];
  const initial = safeDonor.fullName.charAt(0).toUpperCase() || 'D';
  const color = colors[(initial.charCodeAt(0) % colors.length)];

  return (
    <div className="
      flex flex-col sm:flex-row justify-between sm:items-center 
      gap-4 p-5
      bg-white dark:bg-gray-800 
      rounded-xl shadow-md 
      border border-gray-100 dark:border-gray-700/50
    ">
      <div className="flex items-center gap-4">
        {/* Initials */}
        <div className={`
          flex-shrink-0 w-12 h-12 rounded-lg 
          ${color}
          flex items-center justify-center
          text-xl font-bold
        `}>
          {initial}
        </div>

        
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {safeDonor.fullName}
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
            
            <span className="flex items-center gap-1.5">
              <FiHeart className="w-4 h-4 text-red-500" />
              Blood Group: <strong className="text-gray-800 dark:text-gray-200">{safeDonor.bloodGroup}</strong>
            </span>

            
            <span className="flex items-center gap-1.5 mt-1 sm:mt-0">
              <FiMapPin className="w-4 h-4 text-green-500" />
              Location: <strong className="text-gray-800 dark:text-gray-200">{safeDonor.city}, {safeDonor.state}</strong>
            </span>
            
          </div>
        </div>
      </div>

      
      <a
        href={`tel:${safeDonor.phone}`}
        className="
          flex-shrink-0
          flex items-center justify-center gap-2 
          bg-red-600 text-white font-medium
          px-5 py-3 rounded-md
          hover:bg-red-700 transition-colors duration-200
          dark:bg-red-500
          sm:w-auto w-full
        "
      >
        <FiPhone />
        <span>Request Contact</span>
      </a>
    </div>
  );
};
