import { useState, useEffect } from 'react';
import { getAllCamps } from '../../services/campService'; 
import { onAuthChange } from '../../services/authService';
import {CampRow} from './CampRow';
import { FiChevronDown, FiChevronUp, FiLoader } from 'react-icons/fi';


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

export const AllCamps = () => {
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [user, setUser] = useState(null);
  const [categorizedCamps, setCategorizedCamps] = useState({
    ongoing: [],
    upcoming: [],
    finished: [],
  });
  
  
  const [defaultRow, setDefaultRow] = useState(null);

  useEffect(() => {

    const unsubscribe = onAuthChange((user) => {
      setUser(user); 
    });

    const fetchAndCategorizeCamps = async () => {
      setLoading(true);
      
      const { camps: fetchedCamps, today } = await getAllCamps();
      
      const ongoing = [];
      const upcoming = [];
      const finished = [];
      
      
      const now = today; 
      const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      fetchedCamps.forEach(camp => {
        
        const campDate = new Date(camp.date); 
        if (isNaN(campDate.getTime())) {
          console.warn("Invalid date for camp:", camp.id, camp.date);
          return; 
        }
        
        const campDateMidnight = new Date(campDate.getFullYear(), campDate.getMonth(), campDate.getDate());

        
        const startTime24 = parseTime(camp.startTime); 
        const endTime24 = parseTime(camp.endTime);

        
        const campDateLocalStr = campDate.toLocaleDateString('en-CA');// 'en-CA' gives YYYY-MM-DD
        const startDateTime = new Date(`${campDateLocalStr}T${startTime24}`);
        const endDateTime = new Date(`${campDateLocalStr}T${endTime24}`);
        
        
        if (campDateMidnight.getTime() === todayMidnight.getTime()) {
          
          if (now >= startDateTime && now <= endDateTime) {
            ongoing.push(camp);
          } else if (now < startDateTime) {
            
            upcoming.push(camp);
          } else {
            
            finished.push(camp);
          }
        } else if (campDateMidnight > todayMidnight) {
          
          upcoming.push(camp);
        } else {
          
          finished.push(camp);
        }
      });
      
      
      const sortCamps = (camps) => camps.sort((a, b) => new Date(a.date) - new Date(b.date));
      const sortedOngoing = sortCamps(ongoing);
      const sortedUpcoming = sortCamps(upcoming);
      const sortedFinished = sortCamps(finished);

      setCategorizedCamps({
        ongoing: sortedOngoing,
        upcoming: sortedUpcoming,
        finished: sortedFinished,
      });

      
      if (sortedOngoing.length > 0) {
        setDefaultRow({ title: 'Ongoing', camps: sortedOngoing });
      } else if (sortedUpcoming.length > 0) {
        setDefaultRow({ title: 'Upcoming', camps: sortedUpcoming });
      } else {
        setDefaultRow({ title: 'Finished', camps: sortedFinished });
      }
      
      setLoading(false);
    };

    fetchAndCategorizeCamps();

    return () => unsubscribe();
  }, []);

  const { ongoing, upcoming, finished } = categorizedCamps;
  
  
  const allCampRows = [
    { title: 'Ongoing', camps: ongoing },
    { title: 'Upcoming', camps: upcoming },
    { title: 'Finished', camps: finished },
  ].filter(row => row.camps.length > 0); 

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-7 sm:py-12 lg:py-14">
      <div className="max-w-7xl mx-auto">

        
        <div className="flex justify-between items-center mb-10 px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100">
            All Camps
          </h2>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="
              flex items-center gap-2 text-lg font-medium 
              text-red-600 dark:text-red-400 
              hover:text-red-800 dark:hover:text-red-300 transition-colors
            "
          >
            <span>{isExpanded ? 'Show Less' : 'Show All'}</span>
            {isExpanded ? < FiChevronUp/> : <FiChevronDown />}
          </button>
        </div>

        
        <div className="space-y-12">
          {loading ? (
            <div className="flex justify-center items-center h-40">
              <FiLoader className="animate-spin text-red-600 dark:text-red-400 text-4xl" />
              <span className="sr-only">Loading camps...</span>
            </div>
          ) : isExpanded ? (
            
            allCampRows.length > 0 ? (
              allCampRows.map(row => (
                <CampRow key={row.title} title={row.title} camps={row.camps} user={user} />
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400 px-6 lg:px-8">No camps found.</p>
            )
          ) : (
            
            defaultRow && defaultRow.camps.length > 0 ? (
              <CampRow title={defaultRow.title} camps={defaultRow.camps} user={user}/>
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400 px-6 lg:px-8">No camps found.</p>
            )
          )}
        </div>

      </div>
    </section>
  );
};
