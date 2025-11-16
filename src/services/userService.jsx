import { doc, setDoc, getDoc } from "firebase/firestore"; 
import { db } from "../firebase/config"; // Adjust path as needed

/**
 * Saves a new user's data to the 'users' collection in Firestore.
 * @param {string} uid - The user's unique ID from Firebase Auth.
 * @param {object} userData - Data object containing user details.
 * (e.g., { fullName, email, age, gender, ...city, state, pincode })
 */
export const saveUserData = async (uid, userData) => {
  if (!uid) throw new Error("No UID provided for saving user data.");

  try {
    const userDocRef = doc(db, "users", uid);
    // This spread operator (...) automatically includes all new fields
    // (city, state, pincode) passed in the userData object.
    await setDoc(userDocRef, {
      ...userData,
      uid: uid, 
      createdAt: new Date(), 
    });

    console.log("User data saved successfully with ID:", uid);

  } catch (error) {
    console.error("Error saving user data:", error.message);
    throw error;
  }
};

/**
 * Fetches a single user's data from the 'users' collection.
 * @param {string} uid - The user's unique ID from Firebase Auth.
 * @returns {Promise<object|null>} - The user's data object or null if not found.
 */
export const getUserData = async (uid) => {
  if (!uid) return null;
  
  try {
    const userDocRef = doc(db, "users", uid);
    const docSnap = await getDoc(userDocRef);
    
    if (docSnap.exists()) {
      // This automatically returns all fields, including
      // city, state, and pincode if they exist.
      return docSnap.data();
    } else {
      console.warn("No user data found for UID:", uid);
      return null;
    }
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
};