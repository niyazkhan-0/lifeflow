
import { FiCheckCircle } from 'react-icons/fi';
import criteria from '../../../data/eligibilityCriteria.json';

export const EligibilityChecklist = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            Become a Blood Donor
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Join our community of lifesavers and make a difference today.
          </p>
        </div>


        <div className="
          mt-12 sm:mt-16 max-w-4xl mx-auto 
          bg-white dark:bg-gray-800 
          rounded-xl shadow-xl 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">
            Donor Eligibility Checklist
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-8">
            Please ensure you meet the following criteria before registering as a blood donor:
          </p>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {criteria.map((item) => (
              <div
                key={item.id}
                className="
                  flex items-center gap-3 p-4 
                  bg-gray-50 dark:bg-gray-700/50 
                  rounded-lg
                "
              >
                <FiCheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                <span className="text-gray-800 dark:text-gray-200">
                  {item.text}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};