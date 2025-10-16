// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD9IgEsdIpxQ-I5c_a8HEAx52NAAjHn11U",
  authDomain: "fir-fighter-fa0a8.firebaseapp.com",
  projectId: "fir-fighter-fa0a8",
  storageBucket: "fir-fighter-fa0a8.firebasestorage.app",
  messagingSenderId: "247339172733",
  appId: "1:247339172733:web:83b58e6eceeb911d4d0214",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
