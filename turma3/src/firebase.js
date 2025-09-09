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
  apiKey: "AIzaSyBrfg-c5bkatjW5VlK4xdtkjv9I2d8yXfE",
  authDomain: "test-d14ae.firebaseapp.com",
  projectId: "test-d14ae",
  storageBucket: "test-d14ae.firebasestorage.app",
  messagingSenderId: "621164573414",
  appId: "1:621164573414:web:b8d2b97caa131d206dc127",
  measurementId: "G-RYDS2DDQ5Z"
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