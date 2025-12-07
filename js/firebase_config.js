// FILE: js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object
const firebaseConfig = {
    apiKey: "AIzaSyAIrOLWBVsk_gc6gpnelH1hiayXCmRYg0g",
    authDomain: "skillswap-8b169.firebaseapp.com",
    projectId: "skillswap-8b169",
    storageBucket: "skillswap-8b169.firebasestorage.app",
    messagingSenderId: "477256101476",
    appId: "1:477256101476:web:8f47f069332a36b3b57971",
    measurementId: "G-L2CNT0098R"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
