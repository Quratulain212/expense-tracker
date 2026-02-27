import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAMcJQmUuFwv675Hy8vAnoSXstkRPEwfZg",
  authDomain: "expense-tracker-7a4a6.firebaseapp.com",
  projectId: "expense-tracker-7a4a6",
  storageBucket: "expense-tracker-7a4a6.firebasestorage.app",
  messagingSenderId: "42531800408",
  appId: "1:42531800408:web:49ab02ff77944c3b81912d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);