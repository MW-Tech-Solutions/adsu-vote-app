
'use client';

import { initializeApp, getApps, getApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBhZ_SRWBA02TQHXXyuKibK4InPR4LdMk4",
  authDomain: "studio-5685920406-53e9f.firebaseapp.com",
  projectId: "studio-5685920406-53e9f",
  storageBucket: "studio-5685920406-53e9f.firebasestorage.app",
  messagingSenderId: "794796705662",
  appId: "1:794796705662:web:f618f06ae3853a5397152f"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export { app, firebaseConfig };
