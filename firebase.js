
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQvPScPCXbk787NQU4A9fu5J9R1ugGUmA",
  authDomain: "fts-25-bd2ca.firebaseapp.com",
  projectId: "fts-25-bd2ca",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase initialized");
