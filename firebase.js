// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBzloodZX4_jp3lRkhYDj70ABbnZUzIxBc",
    authDomain: "trashtotreasure-51b31.firebaseapp.com",
    projectId: "trashtotreasure-51b31",
    storageBucket: "trashtotreasure-51b31.appspot.com",
    messagingSenderId: "640912169541",
    appId: "1:640912169541:web:abc2789dff7f327b4fa12c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { auth };