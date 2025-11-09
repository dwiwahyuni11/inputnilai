// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDI8TyjvtgiaEef8peFZJeU1vftVzoNhUA",
  authDomain: "projectinputnilai.firebaseapp.com",
  projectId: "projectinputnilai",
  storageBucket: "projectinputnilai.firebasestorage.app",
  messagingSenderId: "787962347583",
  appId: "1:787962347583:web:db60377f7e47f24a04388a",
  measurementId: "G-6YW1FD7012"
};

// Inisialisasi Firebase dan Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Ekspor agar bisa dipakai di file lain
export { db };
