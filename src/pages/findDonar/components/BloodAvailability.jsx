import { useState, useEffect } from 'react';
import { getDonorCountsByBloodGroup } from '../../../services/donorService'; 
import { AvailabilityCard } from './AvailabilityCard'; 
import { FiLoader } from 'react-icons/fi';

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];


const styleTag = `
  .availability-scroll-container::-webkit-scrollbar { display: none; }
  .availability-scroll-container { -ms-overflow-style: none; scrollbar-width: none; }
`;

export const BloodAvailability = () => {
  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        setLoading(true);
        const donorCounts = await getDonorCountsByBloodGroup();
        setCounts(donorCounts);
      } catch (error) {
        console.error("Failed to fetch donor counts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCounts();
  }, []);

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-4 sm:py-6 lg:py-7">
      <style>{styleTag}</style>
      
     
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        
        <div className="
          max-w-4xl mx-auto 
          bg-white dark:bg-gray-800 
          rounded-xl shadow-sm 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
          overflow-hidden
        ">
       
        
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
            Blood Availability Dashboard
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-8">
            Current stock levels across blood groups in our network.
          </p>

          
          {loading ? (
            <div className="flex justify-center items-center h-48">
              <FiLoader className="animate-spin text-red-600 dark:text-red-400 text-4xl" />
            </div>
          ) : (
            <div className="availability-scroll-container flex gap-6 overflow-x-auto py-2">
              {bloodGroups.map((group) => (
                <AvailabilityCard 
                  key={group} 
                  bloodGroup={group} 
                  count={counts ? counts[group] : 0} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};