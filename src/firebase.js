// Importa funciones necesarias
import { initializeApp } from "firebase/app";

const e = import.meta.env;
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: e.VITE_FIREBASE_API_KEY,
  authDomain: e.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: e.VITE_FIREBASE_PROJECT_ID,
  storageBucket: e.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: e.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: e.VITE_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey ||!firebaseConfig.projectId) 
  throw new Error("Configure .env.local antes de iniciar.");

// Inicializa Firebase
const app = initializeApp(firebaseConfig);


