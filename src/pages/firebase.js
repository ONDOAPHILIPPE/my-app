// src/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  setPersistence, 
  browserLocalPersistence 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// ✅ Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC__eDN6DKud-X6e_6gyhIgIcT7FbpXZSE",
  authDomain: "shopping-1-ca183.firebaseapp.com",
  projectId: "shopping-1-ca183",
  storageBucket: "shopping-1-ca183.appspot.com",
  messagingSenderId: "965984803967",
  appId: "1:965984803967:web:d578aae5b131f2b581f34a",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication
export const auth = getAuth(app);

// ✅ Set persistence (keeps user logged in after refresh)
setPersistence(auth, browserLocalPersistence)
  .then(() => console.log("🔒 Auth persistence set to LOCAL"))
  .catch((err) => console.error("⚠️ Persistence error:", err.message));

// ✅ Google Auth Provider
export const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

// ✅ Firestore Database
export const db = getFirestore(app);

// ✅ Firebase Storage (optional — for future if you switch from Cloudinary)
export const storage = getStorage(app);

// ✅ Debug confirmation
console.log("✅ Firebase initialized successfully:", app.name);

// ✅ Export app (for reuse)
export default app;
