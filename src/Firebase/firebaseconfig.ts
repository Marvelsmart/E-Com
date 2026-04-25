
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyATHd6Uo844-gK5NpPrmzWETY7tvO90O4w",
  authDomain: "aurora-98522.firebaseapp.com",
  projectId: "aurora-98522",
  storageBucket: "aurora-98522.firebasestorage.app",
  messagingSenderId: "1097116489932",
  appId: "1:1097116489932:web:14291e94c75d46f9920a69",
  measurementId: "G-19G6584C9F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);