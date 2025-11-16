import { FiPhone } from 'react-icons/fi';

export const EmergencyHelpline = () => {
    const phoneNumber = "+91 8275 097 876";
    const formattedNumber = "+91-8275-097-876";

    return (
        <section className="bg-gray-50 dark:bg-gray-900 py-4 sm:py-6 lg:py-7">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                <a
                    href={`tel:${phoneNumber}`}
                    className="
            group 
            max-w-4xl mx-auto 
            block px-10 py-4 
            bg-red-600
            dark:bg-red-500
            rounded-xl shadow-xl 
            text-center text-white
            transform transition-all duration-300 
            hover:shadow-2xl hover:-translate-y-1
            focus:outline-none focus:ring-4 focus:ring-red-400
          "
                >
                    
                    <div className="flex justify-center mb-4">
                        <div className="
              p-3 bg-red-700/50 
              rounded-full 
              group-hover:bg-red-700/80 transition-colors
            ">
                            <FiPhone className="w-8 h-8 text-white" />
                        </div>
                    </div>

                    
                    <h2 className="text-3xl font-extrabold mb-2">
                        Emergency Helpline
                    </h2>
                    <p className="text-lg text-red-100 mb-6">
                        Need immediate help? Call our 24/7 emergency helpline.
                    </p>

                    
                    <div className="
            inline-block 
            bg-red-700/60 
            rounded-lg 
            px-6 py-4 
            mb-6
            group-hover:bg-red-700/80 transition-colors
          ">
                        <span className="flex items-center gap-3 text-4xl font-bold">
                            <FiPhone className="w-7 h-7" />
                            {formattedNumber}
                        </span>
                    </div>

                   
                    <p className="text-sm text-red-100">
                        Available 24 hours a day, 7 days a week.
                    </p>
                </a>

            </div>
        </section>
    );
};