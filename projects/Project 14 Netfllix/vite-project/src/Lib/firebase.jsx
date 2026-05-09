// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBmYiXi19QF64gSoG39iiz5kb1RjLIYZlk",
  authDomain: "netflix-clone-4779f.firebaseapp.com",
  projectId: "netflix-clone-4779f",
  storageBucket: "netflix-clone-4779f.firebasestorage.app",
  messagingSenderId: "1084948455705",
  appId: "1:1084948455705:web:a8ccc05f87a81faa54a588",
  measurementId: "G-P122J9LFB1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
export const db = getFirestore();


