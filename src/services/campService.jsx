import {
  collection,
  getDocs,
  addDoc,
  doc, // <-- ADDED
  updateDoc, // <-- ADDED
  arrayUnion, // <-- ADDED
  arrayRemove // <-- ADDED
} from "firebase/firestore";
import { db } from "../firebase/config"; // adjust path to your firebase.js

/**
 * Fetches all camps and returns them along with the current date.
 * @returns {Promise<object>} - An object { camps: array, today: Date }
 */
export const getAllCamps = async () => {
  const querySnapshot = await getDocs(collection(db, "camps"));
  const camps = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  // Return the current date/time alongside the camps
  return { camps, today: new Date() };
};

/**
 * Creates a new camp document in Firestore.
 * @param {object} campData - The camp data from the form.
 */
export const createCamp = async (campData) => {
  try {
    const campDoc = {
      ...campData,
      // IMPORTANT: Initialize donorsRegistered as an empty array
      // This matches your new requirement.
      donorsRegistered: []
    };
    const docRef = await addDoc(collection(db, "camps"), campDoc);
    return docRef;
  } catch (error) {
    console.error("Error adding camp to Firestore:", error);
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