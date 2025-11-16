import { useState, useEffect } from 'react';
import { FiSearch, FiLoader } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { findDonors } from '../../../services/donorService';
import { DonorResultsModal } from './DonorResultsModal';
import { onAuthChange } from '../../../services/authService'; 
import { getUserData } from '../../../services/userService'; 


const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const urgencyLevels = ["Normal", "Urgent", "Critical"];

export const SearchForDonors = () => {
    const [formData, setFormData] = useState({
        bloodGroup: '', 
        location: '',
        urgency: 'Normal'
    });

    const [userLocation, setUserLocation] = useState(null);
    const [searchResults, setSearchResults] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    
    useEffect(() => {
        const unsubscribe = onAuthChange(async (user) => {
            if (user) {
                
                try {
                    const userData = await getUserData(user.uid);
                    if (userData && userData.city && userData.state && userData.pincode) {
                        setUserLocation({
                            city: userData.city,
                            state: userData.state,
                            pincode: userData.pincode
                        });
                    }
                } catch (err) {
                    console.error("Failed to fetch user data for sorting:", err);
                }
            } else {
                
                setUserLocation(null);
            }
        });

        return () => unsubscribe();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { bloodGroup, location } = formData;

        if (!bloodGroup || !location) {
            toast.error("Please select a blood group and enter a location.");
            return;
        }

        setLoading(true);
        setError('');
        setIsModalOpen(true);

        try {
            
            const donors = await findDonors(bloodGroup, location, userLocation);
            setSearchResults(donors);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch donors. Please try again.");
            toast.error("A search error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <section className="bg-gray-50 dark:bg-gray-900 py-4 sm:py-6 lg:py-7">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">

                    
                    <div className="text-center max-w-2xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-gray-100 mb-4">
                            Find Blood Donors
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Quickly connect with available donors in your area during emergencies.
                        </p>
                    </div>

                    
                    <div className="
            mt-7 sm:mt-11 max-w-4xl mx-auto 
            bg-white dark:bg-gray-800 
            rounded-xl shadow-sm
            p-6 sm:p-10
            border border-gray-100 dark:border-gray-700/50
          ">
                        <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
                            Search for Donors
                        </h2>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">

                            
                            <div className="md:col-span-1">
                                <label htmlFor="bloodGroup" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                                    Blood Group
                                </label>
                                <SelectGroup
                                    id="bloodGroup"
                                    name="bloodGroup"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Blood group</option>
                                    {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                                </SelectGroup>
                            </div>

                            
                            <div className="md:col-span-1">
                                <label htmlFor="location" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                                    Location / Pincode
                                </label>
                                <Input
                                    id="location"
                                    name="location"
                                    type="text"
                                    placeholder="Enter city or pincode"
                                    value={formData.location}
                                    onChange={handleChange}
                                />
                            </div>

                            
                            <div className="md:col-span-1">
                                <label htmlFor="urgency" className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                                    Urgency Level
                                </label>
                                <SelectGroup
                                    id="urgency"
                                    name="urgency"
                                    value={formData.urgency}
                                    onChange={handleChange}
                                >
                                    {urgencyLevels.map(level => <option key={level} value={level}>{level}</option>)}
                                </SelectGroup>
                            </div>

                           
                            <div className="md:col-span-1">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="
                    w-full flex justify-center items-center gap-2 
                    bg-red-600 dark:bg-red-500 text-white font-semibold 
                    py-3 px-4 rounded-md 
                    hover:bg-red-700 dark:hover:bg-red-600 
                    transition-colors duration-200
                    disabled:bg-gray-400 dark:disabled:bg-gray-600
                  "
                                >
                                    {loading ? <FiLoader className="animate-spin" /> : <FiSearch />}
                                    <span>Search Donors</span>
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            </section>

            
            <DonorResultsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                donors={searchResults}
                loading={loading}
                error={error}
            />
        </>
    );
};


const Input = (props) => (
    <input
        {...props}
        className="
      w-full px-4 py-3 
      text-gray-800 dark:text-gray-200 
      bg-gray-100 dark:bg-gray-700 
      border border-gray-200 dark:border-gray-600 
      rounded-md focus:outline-none 
      focus:ring-2 focus:ring-red-500 
      focus:border-transparent
    "
    />
);

const SelectGroup = ({ children, ...props }) => (
    <div className="relative">
        <select
            {...props}
            className="
        appearance-none w-full px-4 py-3 
        text-gray-800 dark:text-gray-200 
        bg-gray-100 dark:bg-gray-700 
        border border-gray-200 dark:border-gray-600 
        rounded-md focus:outline-none 
        focus:ring-2 focus:ring-red-500 
        focus:border-transparent
      "
        >
            {children}
        </select>
        <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 dark:text-gray-500 pointer-events-none">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </span>
    </div>
);