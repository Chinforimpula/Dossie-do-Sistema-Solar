import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAO7-55xy82jUdr1_-F8V-R6-YNYom5BKM",
  authDomain: "dados-espaciais-8b79a.firebaseapp.com",
  databaseURL: "https://dados-espaciais-8b79a-default-rtdb.firebaseio.com",
  projectId: "dados-espaciais-8b79a",
  storageBucket: "dados-espaciais-8b79a.firebasestorage.app",
  messagingSenderId: "412822501096",
  appId: "1:412822501096:web:0790794befc04292523b5d",
};

const isConfigured = () =>
  Object.values(firebaseConfig).every(
    (value) => typeof value === "string" && !value.startsWith("COLE_AQUI")
  );

const app = isConfigured() ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getDatabase(app) : null;

export { firebaseConfig, isConfigured, app, auth, db };
