import { useState, useRef, useEffect } from 'react';
import stories from '../../../../data/stories.json';
import { StoryCard } from './StoryCard';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

export const RealStories = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);


  const [isHovered, setIsHovered] = useState(false);


  const checkScrollAbility = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };


  useEffect(() => {

    setTimeout(checkScrollAbility, 100);
    window.addEventListener('resize', checkScrollAbility);
    return () => window.removeEventListener('resize', checkScrollAbility);
  }, [stories]);


  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;


      const scrollAmount = clientWidth * 0.6;

      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (

    <section className="bg-gray-50 dark:bg-gray-900 py-14 sm:py-18 lg:py-22">

      <style>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">


        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
            Real Stories
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Hear from donors and recipients whose lives have been touched by blood donation.
          </p>
        </div>


        <div
          className="relative mt-12 sm:mt-16"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >


          <button
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            className={`
              absolute -left-4 top-1/2 -translate-y-1/2 z-10 
              bg-white dark:bg-gray-700 
              p-3 rounded-full shadow-lg 
              hover:bg-gray-100 dark:hover:bg-gray-600
              text-gray-700 dark:text-gray-200
              transition-opacity duration-300 hidden md:block
              ${(canScrollLeft && isHovered) ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}
            aria-label="Scroll left"
          >
            <FiArrowLeft className="w-6 h-6" />
          </button>


          <div
            ref={scrollContainerRef}
            onScroll={checkScrollAbility}
            className="
              flex gap-6 
              overflow-x-auto 
              scroll-smooth 
              no-scrollbar /* 1. Using our custom class */
              py-4 /* Add padding for shadow visibility */
              -mx-6 px-6 /* Negative margin to allow full bleed */
            "
          >
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>

          
          <button
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            className={`
              absolute -right-4 top-1/2 -translate-y-1/2 z-10 
              bg-white dark:bg-gray-700 
              p-3 rounded-full shadow-lg 
              hover:bg-gray-100 dark:hover:bg-gray-600
              text-gray-700 dark:text-gray-200
              transition-opacity duration-300 hidden md:block
              ${(canScrollRight && isHovered) ? 'opacity-100' : 'opacity-0 pointer-events-none'}
            `}
            aria-label="Scroll right"
          >
            <FiArrowRight className="w-6 h-6" />
          </button>

        </div>
      </div>
    </section>
  );
};

