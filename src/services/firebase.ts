// src/services/firebase.ts
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, type User } from 'firebase/auth';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBCNiZdgLv9DLh8oigRBTSyIHQcLm5bnnY',
  authDomain: 'residencias-bab2a.firebaseapp.com',
  projectId: 'residencias-bab2a',
  storageBucket: 'residencias-bab2a.firebasestorage.app',
  messagingSenderId: '562543995577',
  appId: '1:562543995577:web:a215aaab5db31cab568968',
  measurementId: 'G-00H3P26NFH',
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Auth con persistencia nativa (RN). initializeAuth debe llamarse UNA sola vez.
let auth = getAuth(app);
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  // Si ya estaba inicializado, usamos el existente
  auth = getAuth(app);
}

const db = getFirestore(app);

export { app, auth, db, onAuthStateChanged };
export type { User };
