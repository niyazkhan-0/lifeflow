import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
  doc,
  updateDoc,
  arrayUnion,
  arrayRemove,
  limit
} from "firebase/firestore";
import { db } from "../firebase/config"; // adjust path

const donorsCollection = collection(db, "donors");
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

/**
 * Fetches all donors and returns a count for each blood group.
 * @returns {Promise<object>} An object mapping blood groups to counts, e.g., { "A+": 10, "A-": 2, ... }
 */
export const getDonorCountsByBloodGroup = async () => {
  // Initialize a map with all blood groups set to 0
  const counts = new Map();
  bloodGroups.forEach(group => {
    counts.set(group, 0);
  });

  try {
    // 1. Fetch all documents in the 'donors' collection
    // We can add `where("isDonor", "==", true)` if you want to be specific
    const q = query(donorsCollection, where("isDonor", "==", true));
    const querySnapshot = await getDocs(q);

    // 2. Count them in JavaScript (much faster than 8 queries)
    querySnapshot.forEach(doc => {
      const donor = doc.data();
      const bloodGroup = donor.bloodGroup;
      if (counts.has(bloodGroup)) {
        counts.set(bloodGroup, counts.get(bloodGroup) + 1);
      }
    });

    // 3. Convert the Map to a simple object
    return Object.fromEntries(counts);

  } catch (error) {
    console.error("Error getting donor counts:", error);
    throw error;
  }
};

/**
 * Checks if a phone number already exists in the 'donors' collection.
 * @param {string} phone - The phone number to check.
 * @returns {Promise<boolean>} - True if the phone number exists, false otherwise.
 */
export const checkPhoneExists = async (phone) => {
  try {
    const q = query(donorsCollection, where("phone", "==", phone));
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty; // Returns true if any doc matches
  } catch (error) {
    console.error("Error checking phone number:", error);
    throw error;
  }
};

/**
 * Creates a new donor document in the 'donors' collection.
 * @param {object} donorData - The complete donor registration data.
 * @returns {Promise<DocumentReference>} - The reference to the new document.
 */
export const createDonor = async (donorData) => {
  try {
    const docRef = await addDoc(donorsCollection, {
      ...donorData,
      isDonor: true, // Add a flag
      createdAt: serverTimestamp(),
    });
    return docRef;
  } catch (error) {
    console.error("Error creating donor document:", error);
    throw error;
  }
};

/**
 * Finds donors based on blood group AND location search.
 * @param {string} bloodGroup - The required blood group (e.g., "A+").
 * @param {string} locationSearch - The city, state, or 6-digit pincode.
 * @param {object | null} userLocation - Optional. { city, state, pincode } of the logged-in user.
 */
export const findDonors = async (bloodGroup, locationSearch, userLocation = null) => {
  if (!bloodGroup || !locationSearch) {
    throw new Error("Blood group and location are required.");
  }

  const baseQuery = query(
    donorsCollection,
    where("bloodGroup", "==", bloodGroup)
  );

  try {
    const querySnapshot = await getDocs(baseQuery);
    const allDonorsWithBloodGroup = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    const searchTerm = locationSearch.toLowerCase().trim();
    const pincodeRegex = /^[0-9]{6}$/;

    // 1. Filter the list based on the search location
    const filteredDonors = allDonorsWithBloodGroup.filter(donor => {
      const city = donor.city ? donor.city.toLowerCase() : "";
      const state = donor.state ? donor.state.toLowerCase() : "";
      const pincode = donor.pincode ? donor.pincode.trim() : "";

      if (pincodeRegex.test(searchTerm)) {
        return pincode === searchTerm;
      } else {
        // Match city OR state
        return city.includes(searchTerm) || state.includes(searchTerm);
      }
    });

    // 2. --- NEW SORTING LOGIC ---
    // If the user is not logged in, just return the filtered list
    if (!userLocation) {
      return filteredDonors.map(donor => ({ ...donor, distanceLabel: null }));
    }

    // User is logged in. Perform smart sort.
    const userCity = userLocation.city?.toLowerCase();
    const userState = userLocation.state?.toLowerCase();
    const userPincode = userLocation.pincode;

    const getSortPriority = (donor) => {
      if (donor.pincode === userPincode) {
        return { priority: 1, label: "Same Pincode" };
      }
      if (donor.city?.toLowerCase() === userCity) {
        return { priority: 2, label: "Same City" };
      }
      if (donor.state?.toLowerCase() === userState) {
        return { priority: 3, label: "Same State" };
      }
      return { priority: 4, label: "Other Area" };
    };

    const sortedDonors = filteredDonors
      .map(donor => ({
        ...donor,
        ...getSortPriority(donor)
      }))
      .sort((a, b) => a.priority - b.priority); // Sort by priority number

    return sortedDonors;

  } catch (error) {
    console.error("Error finding donors:", error);
    throw error;
  }
};


/**
 * Finds the top 3 closest donors to the user's location, regardless of blood group.
 * @param {object} userLocation - { uid, city, state, pincode } of the logged-in user.
 * @returns {Promise<array>} - An array of the top 3 sorted donor objects.
 */
export const findNearbyDonors = async (userLocation) => {
  if (!userLocation) return []; // Return empty if no user location

  try {
    // 1. Fetch ALL donors.
    const q = query(donorsCollection, where("isDonor", "==", true));
    const querySnapshot = await getDocs(q);

    const allDonors = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    // 2. Perform the smart sort
    const userCity = userLocation.city?.toLowerCase();
    const userState = userLocation.state?.toLowerCase();
    const userPincode = userLocation.pincode;

    const getSortPriority = (donor) => {
      // Don't show the user themself in the list
      if (donor.uid === userLocation.uid) {
        return { priority: 99, label: null };
      }
      if (donor.pincode === userPincode) {
        return { priority: 1, label: "Same Pincode" };
      }
      if (donor.city?.toLowerCase() === userCity) {
        return { priority: 2, label: "Same City" };
      }
      if (donor.state?.toLowerCase() === userState) {
        return { priority: 3, label: "Same State" };
      }
      return { priority: 4, label: "Other Area" };
    };

    const sortedDonors = allDonors
      .map(donor => ({
        ...donor,
        ...getSortPriority(donor)
      }))
      .sort((a, b) => a.priority - b.priority);

    // 3. Return only the top 3
    return sortedDonors.slice(0, 3);

  } catch (error) {
    console.error("Error finding nearby donors:", error);
    throw error;
  }
};


/**
 * Adds a user's UID to a camp's 'donorsRegistered' array.
 * @param {string} campId - The ID of the camp document.
 * @param {string} userId - The UID of the user to register.
 */
export const registerForCamp = async (campId, userId) => {
  if (!campId || !userId) throw new Error("Camp ID and User ID are required.");
  try {
    const campDocRef = doc(db, "camps", campId);
    await updateDoc(campDocRef, {
      donorsRegistered: arrayUnion(userId)
    });
  } catch (error) {
    console.error("Error registering for camp:", error);
    throw error;
  }
};

/**
 * Removes a user's UID from a camp's 'donorsRegistered' array.
 * @param {string} campId - The ID of the camp document.
 * @param {string} userId - The UID of the user to unregister.
 */
export const unregisterFromCamp = async (campId, userId) => {
  if (!campId || !userId) throw new Error("Camp ID and User ID are required.");
  try {
    const campDocRef = doc(db, "camps", campId);
    await updateDoc(campDocRef, {
      donorsRegistered: arrayRemove(userId)
    });
  } catch (error) {
    console.error("Error unregistering from camp:", error);
    throw error;
  }
};