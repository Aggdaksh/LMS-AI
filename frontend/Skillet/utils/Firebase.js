import { initializeApp } from "firebase/app"
import { GoogleAuthProvider, getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "skillet-c9a36.firebaseapp.com",
  projectId: "skillet-c9a36",
  storageBucket: "skillet-c9a36.firebasestorage.app",
  messagingSenderId: "329389986560",
  appId: "1:329389986560:web:7ec89a893cd4df6c7519e5"
}

const app = initializeApp(firebaseConfig)

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export { auth, provider }
