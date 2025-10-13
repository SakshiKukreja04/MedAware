// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported as isAnalyticsSupported } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyByQ148hL63ZKkF0PEZjykMRICKPU8yTeE",
  authDomain: "medaware-e26bd.firebaseapp.com",
  projectId: "medaware-e26bd",
  storageBucket: "medaware-e26bd.firebasestorage.app",
  messagingSenderId: "56253583949",
  appId: "1:56253583949:web:82611058f9ce5341920204",
  measurementId: "G-XS4HFSG7EE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only in supported environments (avoids SSR/build errors)
let analytics = null;
try {
  // getAnalytics throws if not supported; guard with isSupported
  isAnalyticsSupported().then((supported) => {
    if (supported) {
      import("firebase/analytics").then(({ getAnalytics: ga }) => {
        analytics = ga(app);
      });
    }
  });
} catch (_) {
  // no-op
}

// Initialize Auth and Google Provider
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, googleProvider };