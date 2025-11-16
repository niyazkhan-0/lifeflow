
import { DonorListItem } from './DonorListItem';
import { FiX, FiLoader, FiUsers } from 'react-icons/fi';

export const DonorResultsModal = ({ isOpen, onClose, donors, loading, error }) => {
  if (!isOpen) return null;

  return (
    
    <div
      className="
        fixed inset-0 bg-black/50 dark:bg-black/70 
        backdrop-blur-sm flex justify-center items-center z-50 p-4
      "
      onClick={onClose}
    >
      
      <div
        className="
          relative bg-gray-50 dark:bg-gray-900 
          rounded-xl shadow-2xl 
          w-full max-w-3xl 
          h-auto max-h-[80vh]
          flex flex-col
        "
        onClick={(e) => e.stopPropagation()}
      >
        
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Available Donors
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-2"
            aria-label="Close modal"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        
        <div className="flex-grow p-6 space-y-4 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center items-center h-48">
              <FiLoader className="animate-spin text-red-600 dark:text-red-400 text-4xl" />
            </div>
          ) : error ? (
            <div className="flex justify-center items-center h-48 text-red-600 dark:text-red-400">
              {error}
            </div>
          ) : donors.length > 0 ? (
            
            donors.map((donor) => (
              <DonorListItem key={donor.id} donor={donor} />
            ))
          ) : (
            
            <div className="flex flex-col justify-center items-center h-48 text-gray-600 dark:text-gray-400">
              <FiUsers className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-semibold">No Donors Found</h3>
              <p>Try searching a different location or blood group.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};