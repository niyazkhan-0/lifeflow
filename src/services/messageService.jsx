import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config"; // adjust path to your firebase.js

/**
 * Saves a new contact message to the 'messages' collection in Firestore.
 * @param {object} messageData - { name, email, message }
 * @returns {Promise<DocumentReference>}
 */
export const saveMessage = async (messageData) => {
  try {
    const docRef = await addDoc(collection(db, "messages"), {
      ...messageData,
      sentAt: serverTimestamp(), // Adds a server-side timestamp
    });
    return docRef;
  } catch (error) {
    console.error("Error saving message to Firestore:", error);
    throw error; // Re-throw to be handled by the component
  }
};