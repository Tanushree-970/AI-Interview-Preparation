// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-ed78a.firebaseapp.com",
  projectId: "interviewiq-ed78a",
  storageBucket: "interviewiq-ed78a.firebasestorage.app",
  messagingSenderId: "521516665999",
  appId: "1:521516665999:web:07c0b789be7c7fcefe34fa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: "select_account"
});
export {auth , provider};