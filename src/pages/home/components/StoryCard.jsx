

export const StoryCard = ({ story }) => {
  return (
    
    <div className="
      flex-shrink-0 
      w-[90vw] max-w-md sm:w-[420px] 
      bg-white dark:bg-gray-800 
      rounded-xl shadow-lg 
      p-6 border border-gray-100 dark:border-gray-700/50
    ">
      <div className="flex items-start gap-4">
        
        
        <img
          className="
            flex-shrink-0 w-14 h-14 rounded-full 
            object-cover shadow-md
          "
          src={story.imageUrl}
          alt={story.name}
          
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = `https://placehold.co/56x56/eeeeee/aaaaaa?text=?`;
          }}
        />
        
        
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {story.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {story.role}
          </p>
        </div>
      </div>
      
      
      <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        "{story.story}"
      </p>
    </div>
  );
};