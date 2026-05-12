
'use server';

import { z } from 'zod';
import { doc, setDoc, collection, addDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { logAuditEvent } from '@/lib/audit';

const ElectionSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  startDate: z.string(),
  endDate: z.string(),
  status: z.enum(['draft', 'active', 'completed', 'cancelled', 'suspended']),
  type: z.enum(['dean', 'hod', 'general']),
  scopeId: z.string().optional(),
  createdBy: z.string(),
});

export async function createElection(data: z.infer<typeof ElectionSchema>) {
  const { firestore } = initializeFirebase();
  
  try {
    const validated = ElectionSchema.parse(data);
    const electionRef = collection(firestore, 'elections');
    
    const docRef = await addDoc(electionRef, {
      ...validated,
      createdAt: new Date().toISOString(),
    });

    await logAuditEvent({
      action: 'CREATE_ELECTION',
      performedBy: validated.createdBy,
      details: `Election "${validated.title}" (Type: ${validated.type}) created with ID: ${docRef.id}`,
    });

    return { success: true, id: docRef.id };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateElectionStatus(electionId: string, status: string, adminId: string) {
  const { firestore } = initializeFirebase();
  
  try {
    const electionRef = doc(firestore, 'elections', electionId);
    await setDoc(electionRef, { status }, { merge: true });

    await logAuditEvent({
      action: 'UPDATE_ELECTION_STATUS',
      performedBy: adminId,
      details: `Election ${electionId} status transition to ${status}`,
    });

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
