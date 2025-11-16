import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut, // <-- ADDED
  onAuthStateChanged // <-- ADDED
} from "firebase/auth";
import { auth } from "../firebase/config"; // Adjust path as needed

/**
 * Creates a new user with email and password.
 * @param {string} email - User's email.
 * @param {string} password - User's password.
 * @returns {Promise<object>} - Firebase UserCredential object.
 */
export const signUpWithEmail = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // On success, Firebase automatically signs the user in.
    // The 'user' object is available at userCredential.user
    return userCredential;
  } catch (error) {
    console.error("Error signing up:", error.message);
    // Re-throw the error to be caught by the component
    throw error;
  }
};

/**
 * Signs in an existing user with email and password.
 * @param {string} email - User's email.
 * @param {string} password - User's password.
 * @returns {Promise<object>} - Firebase UserCredential object.
 */
export const signInWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    // On success, the 'user' object is available at userCredential.user
    return userCredential;
  } catch (error) {
    console.error("Error signing in:", error.message);
    // Re-throw the error to be caught by the component
    throw error;
  }
};

/**
 * Signs out the current user.
 * @returns {Promise<void>}
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out:", error.message);
    // Re-throw the error to be caught by the component
    throw error;
  }
};

/**
 * Listens to authentication state changes.
 * @param {function} callback - The function to call when auth state changes.
 * It receives the (user) object or null.
 * @returns {function} - The unsubscribe function from Firebase.
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};