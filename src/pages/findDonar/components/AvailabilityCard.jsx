

const getAvailability = (count) => {
    if (count === 0) {
        return {
            level: "None",
            colors: "text-gray-600 dark:text-gray-400 border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800",
            barColor: "bg-gray-400",
            barWidth: "w-[5%]"
        };
    }
    if (count >= 1 && count <= 3) {
        return {
            level: "Critical",
            colors: "text-red-600 dark:text-red-400 border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/50",
            barColor: "bg-red-500",
            barWidth: "w-1/3"
        };
    }
    if (count >= 4 && count <= 6) {
        return {
            level: "Low",
            colors: "text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-900/50",
            barColor: "bg-yellow-500",
            barWidth: "w-2/3"
        };
    }
    // count >= 7
    return {
        level: "Adequate",
        colors: "text-green-600 dark:text-green-400 border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/50",
        barColor: "bg-green-500",
        barWidth: "w-full"
    };
};

export const AvailabilityCard = ({ bloodGroup, count }) => {
    const { level, colors, barColor, barWidth } = getAvailability(count);

    return (
        <div className={`
      flex-shrink-0 
      w-[200px] 
      h-full p-5
      border-2 ${colors} 
      rounded-xl 
      flex flex-col justify-between
    `}>
            <div>
                <h3 className="text-3xl font-extrabold">{bloodGroup}</h3>
                <p className="text-xl font-semibold mt-1">{level}</p>
            </div>

            <div className="mt-6">
                <p className="text-sm font-medium mb-1">{count} Donors Available</p>
                
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div
                        className={`h-2.5 rounded-full ${barColor} ${barWidth} transition-all duration-500`}
                    ></div>
                </div>
            </div>
        </div>
    );
};