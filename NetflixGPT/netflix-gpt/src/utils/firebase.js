// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAzOZQp1qcxt4mniYix5L2v7nnsAnkDToM",
  authDomain: "netflix-gpt-351d9.firebaseapp.com",
  projectId: "netflix-gpt-351d9",
  storageBucket: "netflix-gpt-351d9.firebasestorage.app",
  messagingSenderId: "672626721007",
  appId: "1:672626721007:web:3a9cec34541082f8a91b1a",
  measurementId: "G-1LJ4CVYNJZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth()