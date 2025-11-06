// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDEor5HRF-SLOx4nOv7BYc2AK85FOvQL6c",
  authDomain: "atv9-b0555.firebaseapp.com",
  projectId: "atv9-b0555",
  storageBucket: "atv9-b0555.firebasestorage.app",
  messagingSenderId: "186351233699",
  appId: "1:186351233699:web:16369a6064c5a250ce2d16",
  measurementId: "G-WZTW18V735"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);