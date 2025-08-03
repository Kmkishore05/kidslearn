import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAdAEVovdCQvsaKl4VrMNi6LoO9nqNlW-Y",
  authDomain: "kidslearnlogin.firebaseapp.com",
  projectId: "kidslearnlogin",
  storageBucket: "kidslearnlogin.appspot.com",
  messagingSenderId: "1011857551258",
  appId: "1:1011857551258:web:4c56e9a448b842d35a1423"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const provider = new GoogleAuthProvider();

export { provider, auth, db, storage };
