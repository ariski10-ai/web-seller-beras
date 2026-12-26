import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDbrhwgRjsSXQ3S1I5vE6GalcLB6EGbACs",
  authDomain: "p2p-arindaexchange.firebaseapp.com",
  projectId: "p2p-arindaexchange",
  storageBucket: "p2p-arindaexchange.firebasestorage.app",
  messagingSenderId: "255432256626",
  appId: "1:255432256626:web:b9e7bd6798e1f0e1f8a6eb",
  measurementId: "G-0XF15VLZ2B"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);