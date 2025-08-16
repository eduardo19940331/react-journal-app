// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore/lite';
// import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCja6AkXE2SXY-h2UdlmnxYt67eAmyQCaE",
    authDomain: "curso-react-journal-37be0.firebaseapp.com",
    projectId: "curso-react-journal-37be0",
    storageBucket: "curso-react-journal-37be0.firebasestorage.app",
    messagingSenderId: "38925907355",
    appId: "1:38925907355:web:6b4cdc403a836d5dc31d3e",
    measurementId: "G-FYV82WNDQ1"
};

// Initialize Firebase
export const FirebaseApp = initializeApp(firebaseConfig);
export const FirebaseAuth = getAuth(FirebaseApp);
export const FirebaseDB = getFirestore(FirebaseApp);

// export const analytics = getAnalytics(app);