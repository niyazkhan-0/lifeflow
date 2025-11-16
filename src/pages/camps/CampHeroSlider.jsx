import React, { useState, useEffect, useCallback } from 'react';
import sliderData from '../../../data/campSlider.json'; // Adjust path
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

export const CampHeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false); 
  const slideCount = sliderData.length;

  
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchDiff, setTouchDiff] = useState(0);

  
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slideCount - 1 ? 0 : prev + 1));
  }, [slideCount]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slideCount - 1 : prev - 1));
  }, [slideCount]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  
  useEffect(() => {
    if (isPaused) return; 

    const intervalId = setInterval(() => {
      nextSlide();
    }, 5000); 

    
    return () => clearInterval(intervalId);

  }, [isPaused, nextSlide]);

  
  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX);
    setIsPaused(true); 
  };

  const handleTouchMove = (e) => {
    if (touchStartX === null) return;
    const currentX = e.touches[0].clientX;
    setTouchDiff(currentX - touchStartX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null) return;

    const swipeThreshold = 50; 
    if (Math.abs(touchDiff) > swipeThreshold) {
      
      if (touchDiff > 0) {
        prevSlide();
      }
      
      else {
        nextSlide();
      }
    }

    
    setTouchStartX(null);
    setTouchDiff(0);
    
    setTimeout(() => setIsPaused(false), 500);
  };


  return (
    <div
      // --- THIS IS THE FIX ---
      // Increased mobile height from h-[400px] to h-[500px]
      className="relative w-full h-[500px] md:h-[500px] lg:h-[600px] overflow-hidden" 
      
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      
      <div
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        
        {sliderData.map((slide) => (
          <div
            key={slide.id}
            className="relative w-full h-full flex-shrink-0"
          >
            
            <img
              src={slide.imageUrl}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover"
              
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/1920x1080/333/666?text=Image+Not+Found"; }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

            
            <div className="relative z-10 h-full flex flex-col justify-center items-start max-w-7xl mx-auto px-6 lg:px-8">
              <div className="max-w-2xl drop-shadow-md">

                
                <p className="
                  text-gray-200 
                  font-bold text-sm md:text-base 
                  uppercase tracking-wider mb-4
                ">
                  {slide.title}
                </p>

                
                <h1 className="
                  text-white 
                  text-3xl sm:text-4xl lg:text-5xl 
                  font-extrabold leading-tight 
                  break-words
                ">
                  {slide.description}
                </h1>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- Controls --- */}
      <button
        onClick={prevSlide}
        className="
          absolute top-1/2 left-4 -translate-y-1/2 z-20 p-3 
          bg-white/20 dark:bg-black/20 text-white rounded-full 
          hover:bg-white/40 dark:hover:bg-black/40 
          transition-colors 
          hidden md:block /* This hides it on mobile */
        "
        aria-label="Previous slide"
      >
        <FiArrowLeft className="w-6 h-6" />
      </button>

      
      <button
        onClick={nextSlide}
        className="
          absolute top-1/2 right-4 -translate-y-1/2 z-20 p-3 
          bg-white/20 dark:bg-black/20 text-white rounded-full 
          hover:bg-white/40 dark:hover:bg-black/40 
          transition-colors 
          hidden md:block /* This hides it on mobile */
        "
        aria-label="Next slide"
      >
        <FiArrowRight className="w-6 h-6" />
      </button>

      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {sliderData.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`
              w-3 h-3 rounded-full transition-colors
              ${currentSlide === index ? 'bg-white' : 'bg-white/40 hover:bg-white/70'}
            `}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};