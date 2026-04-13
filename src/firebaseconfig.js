// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8VrtrQo1kzQi3Aqyg0FdfMdPX2k_DBIM",
  authDomain: "project-k-a3ef5.firebaseapp.com",
  projectId: "project-k-a3ef5",
  storageBucket: "project-k-a3ef5.appspot.com",
  messagingSenderId: "370656820412",
  appId: "1:370656820412:web:6adbe88492928b44c264b9",
  measurementId: "G-HRK5DHSXE4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const firestore=getFirestore(app);
export const storage = getStorage(app);