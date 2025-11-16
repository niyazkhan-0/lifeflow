import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CampCard } from '../../camps/CampCard';
import { FiList } from 'react-icons/fi';
import { getAllCamps } from "../../../services/campService";
import { onAuthChange } from "../../../services/authService";


const parseTime = (timeStr) => {
    if (!timeStr) return "00:00";
    const formattedTimeStr = timeStr.replace(/\s/g, '').toLowerCase();
    let [time, modifier] = ["", ""];
    if (formattedTimeStr.includes('am')) {
        time = formattedTimeStr.replace('am', '');
        modifier = 'am';
    } else if (formattedTimeStr.includes('pm')) {
        time = formattedTimeStr.replace('pm', '');
        modifier = 'pm';
    } else {
        time = formattedTimeStr;
    }
    let [hours, minutes] = time.split(':');
    if (!minutes) minutes = "00";
    let hoursInt = parseInt(hours, 10);
    if (modifier === 'am' && hoursInt === 12) hoursInt = 0;
    if (modifier === 'pm' && hoursInt !== 12) hoursInt += 12;
    return `${String(hoursInt).padStart(2, '0')}:${minutes.padStart(2, '0')}`;
};


const CampCardSkeleton = () => (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-5 border dark:border-gray-700/50 animate-pulse">
        <div className="flex justify-between items-center mb-4">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-20"></div>
        </div>
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
        <div className="flex justify-between items-center">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-28"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-md w-32"></div>
        </div>
    </div>
);

export const UpComingCamps = () => {
    const [upcomingCamps, setUpcomingCamps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthChange((user) => {
            setUser(user);
        });

        const fetchCamps = async () => {
            setLoading(true);
            try {
                const { camps: fetchedCamps, today } = await getAllCamps();

                const now = today;
                const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                const todayDateStr = todayMidnight.toLocaleDateString('en-CA'); 

                const upcoming = [];
                fetchedCamps.forEach(camp => {
                    const campDate = new Date(camp.date);
                    if (isNaN(campDate.getTime())) return;

                    const campDateMidnight = new Date(campDate.getFullYear(), campDate.getMonth(), campDate.getDate());
                    const campDateStr = campDate.toLocaleDateString('en-CA');

                    if (campDateMidnight > todayMidnight) { 
                        upcoming.push(camp);
                    } else if (campDateStr === todayDateStr) { 
                        const startTime24 = parseTime(camp.startTime);
                        const startDateTime = new Date(`${campDateStr}T${startTime24}:00`);
                        if (now < startDateTime) { 
                            upcoming.push(camp);
                        }
                    }
                });

                const sortedUpcoming = upcoming
                    .sort((a, b) => new Date(a.date) - new Date(b.date))
                    .slice(0, 3);

                setUpcomingCamps(sortedUpcoming);

            } catch (error) {
                console.error("Error fetching camps:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCamps();

        return () => unsubscribe();
    }, []);


    
    const numCamps = upcomingCamps.length;
    let gridContainerClasses = "grid gap-8 mt-12 sm:mt-16";

    if (!loading) {
        if (numCamps === 1) {
            gridContainerClasses += " grid-cols-1 justify-items-center";
        } else if (numCamps === 2) {
            gridContainerClasses += " grid-cols-1 md:grid-cols-2";
        } else { 
            gridContainerClasses += " grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
        }
    } else {
        gridContainerClasses += " grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
    }

    return (
        <section className="bg-white dark:bg-gray-800 py-14 sm:py-18 lg:py-22">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
                        Upcoming Blood Donation Camps
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                        Find a donation camp near you and schedule your lifesaving donation.
                    </p>
                </div>

                
                <div className={gridContainerClasses}>
                    {loading ? (
                        <>
                            <CampCardSkeleton />
                            <CampCardSkeleton />
                            <CampCardSkeleton />
                        </>
                    ) : numCamps > 0 ? (
                        upcomingCamps.map((camp) => {

                            return (
                                <CampCard
                                    key={camp.id}
                                    category="Upcoming"
                                    user={user}
                                    camp={{
                                        ...camp,
                                        name: camp.venue,
                                        location: camp.address,
                                        time: `${camp.startTime} - ${camp.endTime}`
                                    }}
                                />
                            );
                        })
                    ) : (
                        <div className="text-center text-gray-600 dark:text-gray-400 py-10 col-span-1 md:col-span-2 lg:col-span-3">
                            No upcoming camps scheduled. Please check back later!
                        </div>
                    )}
                </div>

                
                {!loading && numCamps > 0 && (
                    <div className="flex justify-center mt-7 sm:mt-9">
                        <button onClick={() => navigate("/campsPage")} className="
                          flex items-center justify-center gap-2 
                          bg-gray-600 text-white 
                          dark:bg-gray-700 dark:hover:bg-gray-600
                          px-8 py-3 rounded-md font-semibold text-lg
                          hover:bg-gray-700 transition-colors duration-200 shadow
                        ">
                            <FiList />
                            <span>View All Camps</span>
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
};