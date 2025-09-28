// src/services/firebaseConfig.js
// Firebase configuration for The Kapturezz

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <-- Firestore for orders

// Your Firebase project details
const firebaseConfig = {
  apiKey: "AIzaSyDmzqiKt_sfSXE7M6gg6h2_DEGImdo-vj0",
  authDomain: "the-kapturezz.firebaseapp.com",
  projectId: "the-kapturezz",
  storageBucket: "the-kapturezz.firebasestorage.app",
  messagingSenderId: "491589016446",
  appId: "1:491589016446:web:3352322b72645f680c712f",
  measurementId: "G-XM8J8JTG6J",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export commonly used Firebase services
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const db = getFirestore(app); // <-- use this in Checkout to write orders

export default app;
