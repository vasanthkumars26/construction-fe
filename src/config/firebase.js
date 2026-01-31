import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBtvrzTs3xtYQeNqeDTGVNHjakdqDf5VpI",
  authDomain: "construction-website-8598b.firebaseapp.com",
  projectId: "construction-website-8598b",
  storageBucket: "construction-website-8598b.firebasestorage.app",
  messagingSenderId: "441317084021",
  appId: "1:441317084021:web:6648218d1565e45c34a13c",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
