import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  push,
  get,
  child,
  remove,
  onValue
} from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.REACT_APP_FIREBASE_DATABASE_URL,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

let app;
try {
  app = initializeApp(firebaseConfig);
} catch (e) {
  console.error("Firebase init error:", e);
}

export const db = getDatabase(app);

// Helpers
export const addRequest = async (data) => {
  try {
    await push(ref(db, "requests"), {
      ...data,
      createdAt: Date.now()
    });
    return { ok: true };
  } catch (e) {
    console.error("Add request error:", e);
    return { ok: false, error: e };
  }
};

export const getAllRequests = (callback, errorCb) => {
  const r = ref(db, "requests");
  const unsubscribe = onValue(
    r,
    snap => {
      const val = snap.val();
      callback(val ? Object.entries(val).map(([id, v]) => ({ id, ...v })) : []);
    },
    err => {
      console.error("Fetch requests error:", err);
      errorCb && errorCb(err);
    }
  );
  return unsubscribe;
};

export const findRequestByPhone = async (phone) => {
  try {
    const snap = await get(child(ref(db), "requests"));
    const data = snap.val() || {};
    for (const id in data) {
      if (data[id].phone === phone) return { ok: true, id, record: data[id] };
    }
    return { ok: false, notFound: true };
  } catch (e) {
    console.error("Lookup error:", e);
    return { ok: false, error: e };
  }
};

export const deleteRequestById = async (id) => {
  try {
    await remove(ref(db, `requests/${id}`));
    return { ok: true };
  } catch (e) {
    console.error("Delete error:", e);
    return { ok: false, error: e };
  }
};

export const subscribeConnection = (callback) => {
  const connRef = ref(db, ".info/connected");
  const unsub = onValue(connRef, snap => {
    callback(!!snap.val());
  });
  return unsub;
};
