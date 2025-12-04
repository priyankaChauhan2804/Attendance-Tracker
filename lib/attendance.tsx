import { db, auth } from "./firebase";
import { collection, addDoc, query, where, getDocs, deleteDoc, Timestamp, doc, getDoc, setDoc } from "firebase/firestore";

const COLLECTION_NAME = "attendance";
const METADATA_COLLECTION = "metadata";
const STATS_DOC = "attendance_stats";


export const getGlobalStats = async () => {
  const docRef = doc(db, METADATA_COLLECTION, STATS_DOC);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data() as { totalClasses: number };
  } else {
    // Return default if not exists (don't create - only admins can create metadata)
    return { totalClasses: 0 };
  }
};

// Helper to increment total classes (for admin/testing)
export const incrementTotalClasses = async () => {
  const stats = await getGlobalStats();
  const newTotal = stats.totalClasses + 1;
  await setDoc(doc(db, METADATA_COLLECTION, STATS_DOC), { totalClasses: newTotal });
  return newTotal;
};

export const saveAttendance = async (record: { status: string; date?: string }) => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  await addDoc(collection(db, COLLECTION_NAME), {
    uid: user.uid,
    status: record.status,
    date: record.date || new Date().toISOString(),
    createdAt: Timestamp.now(),
  });
};

// Mark attendance when student scans QR code
export const markAttendanceByQR = async (qrCodeId: string, userData: { email: string; name: string }) => {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  // Create attendance record with student info
  await addDoc(collection(db, COLLECTION_NAME), {
    studentId: user.uid,
    email: userData.email,
    name: userData.name,
    qrCodeId: qrCodeId,
    timestamp: new Date().toISOString(),
    status: "present",
    createdAt: Timestamp.now(),
  });
};

export interface AttendanceRecord {
  id: string;
  uid: string;
  status: string;
  date: string;
  createdAt: Timestamp;
}

export const getAttendance = async (): Promise<AttendanceRecord[]> => {
  const user = auth.currentUser;
  if (!user) return [];

  const q = query(collection(db, COLLECTION_NAME), where("uid", "==", user.uid));
  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AttendanceRecord));
};

export const resetAttendance = async () => {
  const user = auth.currentUser;
  if (!user) return;

  const q = query(collection(db, COLLECTION_NAME), where("uid", "==", user.uid));
  const querySnapshot = await getDocs(q);

  const deletePromises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
  await Promise.all(deletePromises);
};
