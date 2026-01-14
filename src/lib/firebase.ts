import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyC14Zhgh3T-kW51v69dFPZBN9nM8hhQ6A4",
  authDomain: "todo-app-3b292.firebaseapp.com",
  projectId: "todo-app-3b292",
  storageBucket: "todo-app-3b292.firebasestorage.app",
  messagingSenderId: "219839116546",
  appId: "1:219839116546:web:c5542b15eef5b4901cbe1b",
  measurementId: "G-CY9PZ4BZJH"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

export default app
