

export const HowItWorks = () => {
  return (
    
    <section className="bg-gray-50 dark:bg-gray-900 py-14 sm:py-18 lg:py-22">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Becoming a blood donor is simple and straightforward. Follow these three easy steps.
          </p>
        </div>

        
        <div className="
          grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 
          mt-12 sm:mt-16 text-center
        ">
          
          
          <div className="flex flex-col items-center">
            <div className="
              flex items-center justify-center 
              w-24 h-24 bg-red-600 rounded-xl shadow-lg mb-6
            ">
              <span className="text-4xl font-extrabold text-white">1</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Register
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              Fill out a simple form with your details and health information. It takes less than 5 minutes.
            </p>
          </div>

          
          <div className="flex flex-col items-center">
            <div className="
              flex items-center justify-center 
              w-24 h-24 bg-blue-600 rounded-xl shadow-lg mb-6
            ">
              <span className="text-4xl font-extrabold text-white">2</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Get Notified
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              We'll contact you when there's a need in your area or you can visit a donation camp at your convenience.
            </p>
          </div>

          
          <div className="flex flex-col items-center">
            <div className="
              flex items-center justify-center 
              w-24 h-24 bg-yellow-500 rounded-xl shadow-lg mb-6
            ">
              <span className="text-4xl font-extrabold text-white">3</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Donate
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              The quick and safe donation process takes only about 15 minutes. Refreshments provided afterward.
            </p>
          </div>

        </div> 

      </div>
    </section>
  );
};
