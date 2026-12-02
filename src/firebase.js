import { getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD3mpakFGjBo0rkSIPXop68bN1kivLgUmg",
  authDomain: "gamevibe-4faac.firebaseapp.com",
  projectId: "gamevibe-4faac",
  storageBucket: "gamevibe-4faac.firebasestorage.app",
  messagingSenderId: "573484421339",
  appId: "1:573484421339:web:fc2fae9664d713d6a33cfe",
};

const app =
  getApps().find(({ name }) => name === "[DEFAULT]") ??
  initializeApp(firebaseConfig);

export const auth = getAuth(app);
