
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, onSnapshot, FirestoreError } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

export type UserRole = 'voter' | 'candidate' | 'election_admin' | 'super_admin' | 'results_viewer';

interface UserData {
  email: string;
  role: UserRole;
  name: string;
  fileNumber?: string;
  facultyId?: string;
  departmentId?: string;
  createdAt: string;
}

export function useUser() {
  const auth = useAuth();
  const db = useFirestore();
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) return;

    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setUserData(null);
        setLoading(false);
      }
    });
  }, [auth]);

  useEffect(() => {
    if (!db || !user) {
      if (!user) setLoading(false);
      return;
    }

    setLoading(true);
    const userDocRef = doc(db, 'users', user.uid);
    const unsubscribe = onSnapshot(
      userDocRef, 
      (docSnap) => {
        if (docSnap.exists()) {
          setUserData(docSnap.data() as UserData);
        } else {
          setUserData(null);
        }
        setLoading(false);
      },
      async (err: FirestoreError) => {
        if (err.code === 'permission-denied') {
          const permissionError = new FirestorePermissionError({
            path: userDocRef.path,
            operation: 'get',
          });
          errorEmitter.emit('permission-error', permissionError);
        }
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [db, user]);

  const isAdmin = userData?.role === 'election_admin' || userData?.role === 'super_admin';
  const isSuperAdmin = userData?.role === 'super_admin';
  const isCandidate = userData?.role === 'candidate';

  return { 
    user, 
    userData, 
    loading, 
    role: userData?.role,
    isAdmin,
    isSuperAdmin,
    isCandidate,
    facultyId: userData?.facultyId,
    departmentId: userData?.departmentId
  };
}
