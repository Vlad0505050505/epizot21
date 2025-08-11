// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration'

const API_KEY = import.meta.env.VITE_API_KEY;
const firebaseConfig = {
  apiKey: API_KEY,
  authDomain: "myproject-70120.firebaseapp.com",
  projectId: "myproject-70120",
  storageBucket: "myproject-70120.firebasestorage.app",
  messagingSenderId: "131704697570",
  appId: "1:131704697570:web:3c6260c1caf23858c424bb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);