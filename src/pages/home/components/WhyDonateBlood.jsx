import { useNavigate } from 'react-router-dom';
import {
    FiHeart,      
    FiRepeat,     
    FiCheckSquare 
} from 'react-icons/fi';

export const WhyDonateBlood = () => {
    const navigate = useNavigate()
    return (
        
        <section className="bg-white dark:bg-gray-800 py-14 sm:py-18 lg:py-22">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
                        Why Donate Blood?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Your contribution makes a significant impact in someone's life. Here's why donating blood matters.
                    </p>
                </div>

                
                <div className="
          grid grid-cols-1 md:grid-cols-3 gap-6 
          mt-12 sm:mt-16
        ">

                    
                    <div className="
            transition-all duration-300
            hover:shadow-xl hover:-translate-y-1 hover:border-red-500/50
            bg-white dark:bg-gray-900 
            rounded-xl shadow-lg 
            p-8 flex flex-col items-center text-center
            border border-gray-100 dark:border-gray-700/50
          ">
                        <div className="
              flex items-center justify-center 
              w-16 h-16 bg-red-100 dark:bg-red-500/20 
              rounded-xl mb-6
            ">
                            <FiHeart className="w-8 h-8 text-red-600 dark:text-red-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Saves Lives
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Your single donation can save up to 3 lives in emergency situations and medical treatments.
                        </p>
                    </div>

                    
                    <div className="
                    transition-all duration-300
                    hover:shadow-xl hover:-translate-y-1 hover:border-red-500/50
                    bg-white dark:bg-gray-900 
                    rounded-xl shadow-lg 
                    p-8 flex flex-col items-center text-center
                    border border-gray-100 dark:border-gray-700/50
          ">
                        <div className="
              flex items-center justify-center 
              w-16 h-16 bg-blue-100 dark:bg-blue-500/20 
              rounded-xl mb-6
            ">
                            <FiRepeat className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Replenishes Quickly
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Your body replaces the blood volume within 24-48 hours after donation. It's a renewable resource!
                        </p>
                    </div>

                    
                    <div className="
            transition-all duration-300
            hover:shadow-xl hover:-translate-y-1 hover:border-red-500/50
            bg-white dark:bg-gray-900 
            rounded-xl shadow-lg 
            p-8 flex flex-col items-center text-center
            border border-gray-100 dark:border-gray-700/50
          ">
                        <div className="
              flex items-center justify-center 
              w-16 h-16 bg-yellow-100 dark:bg-yellow-500/20 
              rounded-xl mb-6
            ">
                            <FiCheckSquare className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Simple Process
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            The entire donation process takes only about 15 minutes and is completely safe with minimal discomfort.
                        </p>
                    </div>

                </div> 

                
                <div className="mt-16 sm:mt-20" onClick={() => navigate("/beDonor")}>
                    <div className="
            max-w-4xl mx-auto bg-red-600 rounded-xl 
            p-4 sm:p-7 text-center text-white
            shadow-xl dark:shadow-red-900/40
            transform transition-all duration-300 
            hover:shadow-2xl hover:-translate-y-1 cursor-pointer
          ">
                        <h3 className="text-3xl font-extrabold mb-3">
                            One donation can save 3 lives
                        </h3>
                        <p className="text-lg text-red-100">
                            Every day, thousands of patients need blood transfusions. Your contribution matters and creates a ripple effect of hope.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

