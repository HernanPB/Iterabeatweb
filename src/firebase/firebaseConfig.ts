import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEE8qtJsSREYwATEXCHGnlxi5Hb5XlFVY",
  authDomain: "iterabeatweb.firebaseapp.com",
  projectId: "iterabeatweb",
  storageBucket: "iterabeatweb.firebasestorage.app",
  messagingSenderId: "837345056708",
  appId: "1:837345056708:web:69ea216054b9e268413691",
  measurementId: "G-TXDS5YG2MY"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);
const analytics = getAnalytics(app);

export { app, auth, analytics };
