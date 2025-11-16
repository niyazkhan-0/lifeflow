import { useState, useEffect } from 'react';
import { DonorListItem } from './DonorListItem';
import { FiLoader, FiLogIn, FiUsers } from 'react-icons/fi';
import { onAuthChange } from '../../../services/authService';
import { getUserData } from '../../../services/userService';
import { findNearbyDonors } from '../../../services/donorService';
import { useNavigate } from 'react-router-dom';

export const AvailableDonorsList = () => {
    const [nearbyDonors, setNearbyDonors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = onAuthChange(async (user) => {
            if (user) {
                setUser(user);
                
                try {
                    const userData = await getUserData(user.uid);
                    if (userData && userData.city && userData.state && userData.pincode) {
                        
                        const donors = await findNearbyDonors({
                            uid: user.uid, 
                            city: userData.city,
                            state: userData.state,
                            pincode: userData.pincode
                        });
                        setNearbyDonors(donors);
                    } else {
                        setNearbyDonors([]);
                    }
                } catch (err) {
                    console.error("Failed to fetch nearby donors:", err);
                } finally {
                    setLoading(false);
                }
            } else {
                setUser(null);
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, []);

    return (
        <section className="bg-gray-50 dark:bg-gray-900 py-4 sm:py-6 lg:py-7">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                
                <div className="
          max-w-4xl mx-auto 
          bg-white dark:bg-gray-800 
          rounded-xl shadow-sm
          p-6 sm:p-10
          border border-gray-100 dark:border-gray-700/50
        ">
                    <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-8">
                        Available Donors Near You
                    </h2>

                    <div className="space-y-4">
                        {loading ? (
                            <div className="flex justify-center items-center h-40">
                                <FiLoader className="animate-spin text-red-600 dark:text-red-400 text-4xl" />
                            </div>
                        ) : !user ? (
                            
                            <div className="flex flex-col items-center justify-center h-40 text-center">
                                <FiLogIn className="w-12 h-12 text-gray-400 dark:text-gray-500 mb-4" />
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                                    Log in to see nearby donors
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    We'll show you the closest available donors.
                                </p>
                                <button
                                    onClick={() => navigate('/login&signup')}
                                    className="bg-red-600 text-white font-medium px-5 py-2 rounded-md hover:bg-red-700"
                                >
                                    Login
                                </button>
                            </div>
                        ) : nearbyDonors.length > 0 ? (
                            
                            nearbyDonors.map((donor) => (
                                <DonorListItem key={donor.id} donor={donor} />
                            ))
                        ) : (
                            
                            <div className="flex flex-col items-center justify-center h-40 text-center">
                                <FiUsers className="w-12 h-12 text-gray-400 dark:text-gray-500 mb-4" />
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                                    No Donors Found Nearby
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    We're expanding our network. Try searching by city or pincode above.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};