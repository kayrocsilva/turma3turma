// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";
import { getStorage } from 'firebase/storage'; // Importe o storage
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCr1z5BgziR1tQJnAfF95z1LdBu2fwHG_M",
  authDomain: "testefatec-dab79.firebaseapp.com",
  projectId: "testefatec-dab79",
  storageBucket: "testefatec-dab79.firebasestorage.app",
  messagingSenderId: "665143511286",
  appId: "1:665143511286:web:6fd4818c7fc4eb433e44d7",
  measurementId: "G-SL6QMPRHK5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
const storage = getStorage(app);

// Exportações nomeadas CORRETAS
export { auth, db,  storage};
export default app;