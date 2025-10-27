import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBA8PzrLzy76_PSRHFv6SUGYgAbGNLn6f4",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "sathya-bhoomi-b84ad.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "sathya-bhoomi-b84ad",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "sathya-bhoomi-b84ad.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "167429723501",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:167429723501:web:c468f93fa22ec63b71f664",
}

let app: any
let auth: any
let db: any

try {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
} catch (error) {
  console.warn("[v0] Firebase initialization warning:", error)
  auth = { currentUser: null }
  db = {}
}

export { auth, db }
export default app
