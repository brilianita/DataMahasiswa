import { initializeApp, getApps, getApp } from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDNmLYNTZHL0_nil-9xFsZu6pO5CCtV8pA",
  authDomain: "proyekfirebasemahasiswa.firebaseapp.com",
  projectId: "proyekfirebasemahasiswa",
  storageBucket: "proyekfirebasemahasiswa.firebasestorage.app",
  messagingSenderId: "675834501366",
  appId: "1:675834501366:android:cddfdaf67d1090317674d7",
  databaseURL: "https://proyekfirebasemahasiswa.firebaseio.com"
};

if (!getApps().length) {
  try {
    initializeApp(firebaseConfig);
    console.log('Firebase berhasil di-init manual!');
  } catch (error) {
    console.error('Gagal init Firebase:', error);
  }
} else {
  getApp();
}

export { auth, firestore };