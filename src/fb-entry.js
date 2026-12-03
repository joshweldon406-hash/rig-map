import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentSingleTabManager, collection, doc, setDoc, updateDoc, deleteDoc, getDoc, onSnapshot, writeBatch } from 'firebase/firestore';
window.FB = { initializeApp, initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail,
  initializeFirestore, persistentLocalCache, persistentSingleTabManager, collection, doc, setDoc, updateDoc, deleteDoc, getDoc, onSnapshot, writeBatch };
