
import { motion } from 'framer-motion';

// 2. Define the animation variants
const fadeInAnimation = {
  initial: {
    opacity: 0,
    y: 50, // Start 50px below
  },
  whileInView: {
    opacity: 1,
    y: 0, // Animate to original position
    transition: {
      duration: 0.8,
      ease: [0.68, -0.6, 0.32, 1.6], // Nice bouncy ease
    },
  },
  viewport: {
    once: true, // Only animate once
    amount: 0.3, // Trigger when 30% of the element is in view
  },
};

export const AboutHero = () => {
  return (
    // 3. Apply motion.div and animation props
    <motion.section
      initial={fadeInAnimation.initial}
      whileInView={fadeInAnimation.whileInView}
      viewport={fadeInAnimation.viewport}
      className="bg-gray-50 dark:bg-gray-900 py-5 sm:py-9 lg:py-12"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            About LifeFlow
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Connecting donors with those in need since 2015.
          </p>
        </div>

        {/* Our Mission & Vision Card */}
        <div className="
          mt-12 sm:mt-16 bg-white dark:bg-gray-800 
          rounded-xl shadow-xl 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
            Our Mission & Vision
          </h2>

          {/* Grid for Mission and Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Mission Box */}
            <div className="bg-red-50 dark:bg-red-900/50 p-6 rounded-lg border border-red-200 dark:border-red-700/50">
              <h3 className="text-xl font-semibold text-red-700 dark:text-red-300 mb-3">
                Mission
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                To create a reliable network of blood donors that ensures timely access to safe blood for every patient in need, while promoting voluntary blood donation as a social responsibility.
              </p>
            </div>

            {/* Vision Box */}
            <div className="bg-blue-50 dark:bg-blue-900/50 p-6 rounded-lg border border-blue-200 dark:border-blue-700/50">
              <h3 className="text-xl font-semibold text-blue-700 dark:text-blue-300 mb-3">
                Vision
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                A world where no life is lost due to unavailability of blood, and every community member sees blood donation as a regular, voluntary act of kindness.
              </p>
            </div>

          </div>
        </div>
      </div>
    </motion.section>
  );
};