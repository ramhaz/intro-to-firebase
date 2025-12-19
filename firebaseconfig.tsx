import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAcqwpmKgFn-KYsRhf5pEelxjblixHzglI",
  authDomain: "my-expo-app-ee30d.firebaseapp.com",
  projectId: "my-expo-app-ee30d",
  storageBucket: "my-expo-app-ee30d.firebasestorage.app",
  messagingSenderId: "777142482732",
  appId: "1:777142482732:web:19c58a60c3f6c86595de89"
};

// jeg initialisere én gang
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

export const auth = getAuth(app);