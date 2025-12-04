import { auth, db, fetchDocFromServer } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Signup with role
export const signup = async (email: string, password: string, name: string, role: string) => {
  try {
    // 1️⃣ Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2️⃣ Determine role based on hardcoded emails
    let userRole = role;
    if (email === "admin@gmail.com") {
      userRole = "admin";
    } else if (email === "student@gmail.com") {
      userRole = "student";
    }

    // 3️⃣ Create user document in Firestore
    const userDocRef = doc(db, "users", user.uid);
    const userData = {
      email,
      name,
      role: userRole,
      createdAt: new Date().toISOString(),
    };
    await setDoc(userDocRef, userData);

    // 4️⃣ Cache user locally
    await AsyncStorage.setItem("currentUser", JSON.stringify(userData));

    return { success: true, user, role: userData.role };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Login and verify role from Firestore
export const login = async (email: string, password: string, selectedRole?: string) => {
  try {
    // 1️⃣ Sign in with Firebase Auth
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // 2️⃣ Fetch user document from Firestore to get actual role
    const userData = await fetchDocFromServer("users", user.uid);

    if (!userData) {
      throw new Error("User data not found in database");
    }

    // 3️⃣ Verify the selected role matches the stored role (if role was selected)
    if (selectedRole && userData.role !== selectedRole) {
      throw new Error(`Access denied. You are registered as ${userData.role}, not ${selectedRole}`);
    }

    // 4️⃣ Cache user locally
    await AsyncStorage.setItem("currentUser", JSON.stringify(userData));

    return { success: true, user, role: userData.role };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Logout
export const logout = async () => {
  await auth.signOut();
  await AsyncStorage.removeItem("currentUser");
};

// Get cached current user
export const getCurrentUser = async () => {
  const user = await AsyncStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
};
