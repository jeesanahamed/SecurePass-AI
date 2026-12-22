
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDQi4oUHQ4lEQNOuQ8ehRPTIXmWaOOO9yw",
  authDomain: "pass-ai-6160e.firebaseapp.com",
  projectId: "pass-ai-6160e",
  storageBucket: "pass-ai-6160e.firebasestorage.app",
  messagingSenderId: "842118123155",
  appId: "1:842118123155:web:aceeb5be28945714510766",
  measurementId: "G-BHGVNN9RPJ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
