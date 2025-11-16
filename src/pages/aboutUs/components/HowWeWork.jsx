import React from 'react';
import { motion } from 'framer-motion';
import howWeWorkData from '../../../../data/howWeWork.json';
import { FiBriefcase, FiUserCheck, FiShield } from 'react-icons/fi';

// 4. Create an icon map
const iconMap = {
  FiBriefcase: <FiBriefcase />,
  FiUserCheck: <FiUserCheck />,
  FiShield: <FiShield />,
};

// 5. Define color variants for icons (based on your design)
const colorVariants = {
  red: {
    bg: 'bg-red-100 dark:bg-red-900/50',
    text: 'text-red-600 dark:text-red-400',
  },
  blue: {
    bg: 'bg-blue-100 dark:bg-blue-900/50',
    text: 'text-blue-600 dark:text-blue-400',
  },
  yellow: {
    bg: 'bg-yellow-100 dark:bg-yellow-900/50',
    text: 'text-yellow-600 dark:text-yellow-400',
  },
};

// 6. Define the animation (same as before)
const fadeInAnimation = {
  initial: {
    opacity: 0,
    y: 50,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.68, -0.6, 0.32, 1.6],
    },
  },
  viewport: {
    once: true,
    amount: 0.3,
  },
};

export const HowWeWork = () => {
  return (
    // 7. Apply motion.div and animation props
    <motion.section
      initial={fadeInAnimation.initial}
      whileInView={fadeInAnimation.whileInView}
      viewport={fadeInAnimation.viewport}
      className="bg-gray-50 dark:bg-gray-900 pb-16 sm:pb-20 lg:pb-24" // Use padding-bottom to separate sections
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* "How We Work" Card */}
        <div className="
          bg-white dark:bg-gray-800 
          rounded-xl shadow-xl 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
            How We Work
          </h2>

          {/* List of items */}
          <div className="space-y-8">
            {howWeWorkData.map((item) => {
              const colors = colorVariants[item.color] || colorVariants.blue;
              const icon = iconMap[item.icon] || <FiBriefcase />;
              
              return (
                <div key={item.id} className="flex items-start gap-4 sm:gap-6">
                  {/* Icon */}
                  <div className={`
                    flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 
                    flex items-center justify-center 
                    rounded-lg ${colors.bg}
                  `}>
                    {React.cloneElement(icon, { 
                      className: `w-6 h-6 sm:w-7 sm:h-7 ${colors.text}` 
                    })}
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </motion.section>
  );
};