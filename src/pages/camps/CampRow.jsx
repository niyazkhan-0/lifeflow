import { useState, useRef, useEffect } from 'react';
import { CampCard } from './CampCard';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export const CampRow = ({ title, camps, user }) => {
  const scrollContainerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  
  const styleTag = `
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `;

  
  const checkScrollAbility = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 1);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    const timer = setTimeout(checkScrollAbility, 100);
    window.addEventListener('resize', checkScrollAbility);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkScrollAbility);
    };
  }, [camps]);

  
  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      
      setTimeout(checkScrollAbility, 300);
    }
  };

  return (
    <div
      className="w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <style>{styleTag}</style>

      
      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 px-6 lg:px-8">
        {title} <span className="text-lg font-medium text-gray-500 dark:text-gray-400">({camps.length})</span>
      </h3>

      
      <div className="relative">

        
        <button
          onClick={() => handleScroll('left')}
          className={`
            absolute top-1/2 -left-4 -translate-y-1/2 z-10 
            bg-white dark:bg-gray-700 p-2 rounded-full shadow-lg
            text-gray-700 dark:text-gray-200
            transition-opacity duration-300 hidden md:block
            ${(isHovered && canScrollLeft) ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
          aria-label="Scroll left"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>

        
        <div
          ref={scrollContainerRef}
          onScroll={checkScrollAbility}
          className="
            flex gap-6 overflow-x-auto 
            scroll-smooth no-scrollbar 
            py-4 
            pl-6 pr-6 lg:pl-8 lg:pr-8 
          "
        >
          {camps.map((camp) => (
            
            <CampCard
              key={camp.id}
              category={title} 
              user={user}
              camp={{
                ...camp,
                name: camp.venue,
                location: camp.address,
                donors: camp.donorsRegistered,
                time: `${camp.startTime} - ${camp.endTime}` 
              }}
            />
          ))}
        </div>

        <button
          onClick={() => handleScroll('right')}
          className={`
            absolute top-1/2 -right-4 -translate-y-1/2 z-10 
            bg-white dark:bg-gray-700 p-2 rounded-full shadow-lg
            text-gray-700 dark:text-gray-200
            transition-opacity duration-300 hidden md:block
            ${(isHovered && canScrollRight) ? 'opacity-100' : 'opacity-0 pointer-events-none'}
          `}
          aria-label="Scroll right"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>

      </div>
    </div>
  );
};
