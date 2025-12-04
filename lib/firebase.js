// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  initializeFirestore,
  memoryLocalCache,
  Firestore,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

// 1️⃣ Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA4ikfrwx__o8ZweYREWMdO1EYGguoFDHo",
  authDomain: "ojtproj-e20be.firebaseapp.com",
  projectId: "ojtproj-e20be",
  storageBucket: "ojtproj-e20be.appspot.com",
  messagingSenderId: "290331410148",
  appId: "1:290331410148:web:ae7d8a023ca529b7d136f1",
  measurementId: "G-8RRCD83200",
};

// 2️⃣ Initialize Firebase app
const app = initializeApp(firebaseConfig);

// 3️⃣ Initialize Firestore for React Native
export const db = initializeFirestore(app, {
  localCache: memoryLocalCache(),   // disables offline persistence
  experimentalForceLongPolling: true,
  useFetchStreams: false,
});

// 4️⃣ Initialize other services
export const auth = getAuth(app);
export const storage = getStorage(app);

// 5️⃣ Helper function to get current user UID
export const getCurrentUserUID = () => auth.currentUser?.uid || null;

// 6️⃣ Helper function to fetch Firestore document directly from server
import { doc, getDocFromServer } from "firebase/firestore";

export const fetchDocFromServer = async (collection, docId) => {
  try {
    const docRef = doc(db, collection, docId);
    const docSnap = await getDocFromServer(docRef);
    debugger
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.log("No such document!");
      return null;
    }
  } catch (error) {
    console.error("Error fetching document:", error);
    return null;
  }
};
