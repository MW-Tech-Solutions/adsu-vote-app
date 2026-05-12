'use client';

import { app } from './config';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

let auth: Auth;
let firestore: Firestore;

/**
 * Initializes and returns the Firebase Auth and Firestore instances.
 */
export function initializeFirebase() {
  if (!auth) {
    auth = getAuth(app);
  }
  if (!firestore) {
    firestore = getFirestore(app);
  }
  return { app, auth, firestore };
}

export * from './provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './use-memo-firebase';
export * from './error-emitter';
export * from './errors';
