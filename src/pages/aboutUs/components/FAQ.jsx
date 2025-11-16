import { useState } from 'react';
// 1. Import motion and AnimatePresence
import { motion, AnimatePresence } from 'framer-motion';
// 2. Import the data
import faqData from '../../../../data/faq.json';
// 3. Import icons
import { FiChevronDown } from 'react-icons/fi';

// 4. Define the main section animation (same as before)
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

// 5. Create a separate component for each FAQ item
const FaqItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Define the dropdown animation
    const dropdownAnimation = {
        initial: { opacity: 0, height: 0 },
        animate: {
            opacity: 1,
            height: 'auto',
            transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } // Smooth ease
        },
        exit: {
            opacity: 0,
            height: 0,
            transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
        },
    };

    return (
        <div className="border-b border-gray-200 dark:border-gray-700">
            {/* Clickable Question Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="
          flex justify-between items-center 
          w-full py-5 text-left
          focus:outline-none focus-visible:ring-2 
          focus-visible:ring-red-500 rounded-md
        "
            >
                <span className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    {question}
                </span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }} // Rotate arrow
                    transition={{ duration: 0.3 }}
                >
                    <FiChevronDown className="w-5 h-5 text-gray-500" />
                </motion.div>
            </button>

            {/* 6. AnimatePresence handles the enter/exit animation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="answer"
                        variants={dropdownAnimation}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        className="overflow-hidden" // Prevents text overflow during animation
                    >
                        <p className="pt-2 pb-6 text-gray-700 dark:text-gray-300 leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};


// 7. This is the main component you'll export
export const FAQ = () => {
    return (
        <motion.section
            initial={fadeInAnimation.initial}
            whileInView={fadeInAnimation.whileInView}
            viewport={fadeInAnimation.viewport}
            className="bg-gray-50 dark:bg-gray-900 pb-16 sm:pb-20 lg:pb-24"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* "FAQ" Card */}
                <div className="
          bg-white dark:bg-gray-800 
          rounded-xl shadow-xl 
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
                    <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
                        Frequently Asked Questions
                    </h2>

                    {/* List of FAQ items */}
                    <div className="space-y-2">
                        {faqData.map((item) => (
                            <FaqItem
                                key={item.id}
                                question={item.question}
                                answer={item.answer}
                            />
                        ))}
                    </div>

                </div>
            </div>
        </motion.section>
    );
};