
'use server';

import { collection, addDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

interface AuditParams {
  action: string;
  performedBy: string;
  details: string;
}

/**
 * Centrally managed audit logging utility.
 * Records all critical system actions for compliance.
 */
export async function logAuditEvent({ action, performedBy, details }: AuditParams) {
  const { firestore } = initializeFirebase();
  
  try {
    const auditRef = collection(firestore, 'auditLogs');
    await addDoc(auditRef, {
      action,
      performedBy,
      details,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    // Fail silently but log to server console in production
    console.error('Audit Log Failure:', error);
  }
}
