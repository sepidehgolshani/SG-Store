// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // Import Firestore
import { getAnalytics } from "firebase/analytics";

// Firebase configuration details - replace with your own Firebase project details
const firebaseConfig = {
  apiKey: "AIzaSyCKbdKxrwpa0U5fwq4V2YlYLkB0WACKZKE",
  authDomain: "react-store-firebase-27292.firebaseapp.com",
  projectId: "react-store-firebase-27292",
  storageBucket: "react-store-firebase-27292.firebasestorage.app",
  messagingSenderId: "1065890538009",
  appId: "1:1065890538009:web:5aa55e3a73e46229d78088",
  measurementId: "G-QDEG8PMMPR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore and Auth
export const db = getFirestore(app); // Firestore instance
export const auth = getAuth(app); // Auth instance

// Optional: Initialize Firebase Analytics
const analytics = getAnalytics(app);

// HOW TO USE Firebase:
// Step 1: Create the project
// Go to: https://console.firebase.google.com
// Click "Add project"
// Give your project a name (for example: my-react-shop)
// Turn off Google Analytics for now → Create project
// After creation, enter the project
// Step 2: Enable Authentication
// From the left menu, go to:
// Build → Authentication → Get Started
// Sign-in method
// Choose Email/Password, enable it → Save
// Step 3: Install Firebase
// In your project terminal, run this command:
// npm install firebase
// Step 4: Configuration
// Go to Settings → Project settings
// Under "Your apps" → click Web (icon </>)
// Give your app a name (for example: react-app)
// Register app
// You will get the firebaseConfig code

// Step 5: IMPORTANT>>>>>>>>>
// Go to the Firebase Console:
// https://console.firebase.google.com/
// Select your project (for example: react-store-firebase-27292).
// From the left sidebar, click on “Build” → “Firestore Database”.
// If this is your first time setting up Firestore:
// Click on “Create database”.
// Do not choose “Start in test mode”!
// Instead, select Production mode and proceed.
// Once Firestore is enabled, go to the "Rules" tab at the top (next to “Data” and “Indexes”).
// Now, replace the existing code in the Rules section with the following:

// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /users/{userId} {
//       allow read, write: if request.auth != null && request.auth.uid == userId;
//     }
//   }
// }
