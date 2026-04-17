import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { User, Task, Submission } from "./types";
import { sampleTasks } from "./sampleData";

// ─── Users ────────────────────────────────────────────────────────────────────

export async function createUserProfile(
  uid: string,
  data: Omit<User, "id" | "createdAt">
) {
  await setDoc(doc(db, "users", uid), {
    ...data,
    skills: [],
    score: 0,
    createdAt: serverTimestamp(),
  });
}

export async function getUserProfile(uid: string): Promise<User | null> {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    id: snap.id,
    ...d,
    createdAt: (d.createdAt as Timestamp)?.toDate() ?? new Date(),
  } as User;
}

export async function updateUserProfile(uid: string, data: Partial<User>) {
  await updateDoc(doc(db, "users", uid), data);
}

export async function getAllStudents(): Promise<User[]> {
  const q = query(collection(db, "users"), where("role", "==", "student"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: (d.data().createdAt as Timestamp)?.toDate() ?? new Date(),
  })) as User[];
}

// ─── Tasks ────────────────────────────────────────────────────────────────────

export async function seedTasks() {
  const snap = await getDocs(collection(db, "tasks"));
  if (!snap.empty) return; // already seeded
  for (const task of sampleTasks) {
    await addDoc(collection(db, "tasks"), {
      ...task,
      createdAt: serverTimestamp(),
    });
  }
}

export async function getTasks(): Promise<Task[]> {
  const snap = await getDocs(collection(db, "tasks"));
  const results = snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    createdAt: (d.data().createdAt as Timestamp)?.toDate() ?? new Date(),
  })) as Task[];

  return results.sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}

export async function getTask(id: string): Promise<Task | null> {
  const snap = await getDoc(doc(db, "tasks", id));
  if (!snap.exists()) return null;
  const d = snap.data();
  return {
    id: snap.id,
    ...d,
    createdAt: (d.createdAt as Timestamp)?.toDate() ?? new Date(),
  } as Task;
}

export async function createTask(
  data: Omit<Task, "id" | "createdAt">
): Promise<string> {
  const ref = await addDoc(collection(db, "tasks"), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

// ─── Submissions ──────────────────────────────────────────────────────────────

export async function createSubmission(
  data: Omit<Submission, "id" | "submittedAt">
): Promise<string> {
  const ref = await addDoc(collection(db, "submissions"), {
    ...data,
    submittedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateSubmission(
  id: string,
  data: Partial<Submission>
) {
  await updateDoc(doc(db, "submissions", id), data);
}

export async function getUserSubmissions(userId: string): Promise<Submission[]> {
  // No orderBy here — avoids requiring a composite index.
  // We sort client-side after fetching.
  const q = query(
    collection(db, "submissions"),
    where("userId", "==", userId)
  );
  const snap = await getDocs(q);
  const results = snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
    submittedAt: (d.data().submittedAt as Timestamp)?.toDate() ?? new Date(),
  })) as Submission[];

  // Sort newest first client-side
  return results.sort(
    (a, b) => b.submittedAt.getTime() - a.submittedAt.getTime()
  );
}
