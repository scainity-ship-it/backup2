
"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider, OAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "scaiapp-3fxpx",
  "appId": "1:658210861235:web:7f9938829f168ca1b2c0c6",
  "storageBucket": "scaiapp-3fxpx.firebasestorage.app",
  "apiKey": "AIzaSyDqA00igP0t5uDDWsIE4EoFlY2XKXfkm3I",
  "authDomain": "scaiapp-3fxpx.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "658210861235"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

// Export providers
const googleProvider = new GoogleAuthProvider();
// Request only basic profile information to avoid Google's verification screen during development.
googleProvider.setCustomParameters({
  prompt: 'select_account'
});
googleProvider.addScope('email');
googleProvider.addScope('profile');


const facebookProvider = new FacebookAuthProvider();
const appleProvider = new OAuthProvider('apple.com');


export { app, auth, db, googleProvider, facebookProvider, appleProvider };