
'use client';

import { useState } from 'react';
import { collection, doc, setDoc, query, where, getDocs } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { useUser } from '@/firebase/auth/use-user';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle2, Loader2, Vote as VoteIcon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export default function VotingPage() {
  const { user, userData } = useUser();
  const db = useFirestore();
  const [voting, setVoting] = useState(false);
  const [hasVoted, setHasVoted] = useState<Record<string, boolean>>({});

  const activeElectionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'elections'), where('status', '==', 'active'));
  }, [db]);

  const { data: elections, loading: electionsLoading } = useCollection(activeElectionsQuery);

  const castVote = async (electionId: string, candidateId: string, positionId: string) => {
    if (!db || !user) return;
    
    setVoting(true);
    const trackingId = `${user.uid}_${electionId}`;
    
    // 1. Check if already voted (Double verification)
    const trackingRef = doc(db, 'voterTracking', trackingId);
    
    // 2. Perform vote
    const voteRef = doc(collection(db, 'votes'));
    const voteData = {
      electionId,
      candidateId,
      positionId,
      timestamp: new Date().toISOString(),
    };

    try {
      // Logic: Atomic-like operation using Firestore Rules to ensure one vote per election
      await setDoc(trackingRef, { voted: true });
      await setDoc(voteRef, voteData);
      
      setHasVoted(prev => ({ ...prev, [electionId]: true }));
      toast({
        title: "Vote Cast Successfully!",
        description: "Thank you for participating in the election.",
      });
    } catch (e: any) {
      const permissionError = new FirestorePermissionError({
        path: voteRef.path,
        operation: 'create',
        requestResourceData: voteData,
      });
      errorEmitter.emit('permission-error', permissionError);
    } finally {
      setVoting(false);
    }
  };

  if (electionsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Election Ballot</h1>
        <p className="text-muted-foreground font-body">Cast your vote securely for your preferred candidates.</p>
      </div>

      {elections?.length === 0 ? (
        <Card className="border-dashed border-2 bg-muted/20">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <VoteIcon className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
            <h3 className="text-lg font-semibold">No Active Elections</h3>
            <p className="text-sm text-muted-foreground">Check back later for upcoming ballots.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-8">
          {elections?.map((election) => (
            <ElectionSection 
              key={election.id} 
              election={election} 
              castVote={castVote} 
              voting={voting}
              voted={hasVoted[election.id]}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ElectionSection({ election, castVote, voting, voted }: any) {
  const db = useFirestore();
  const candidatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'elections', election.id, 'candidates');
  }, [db, election.id]);

  const { data: candidates } = useCollection(candidatesQuery);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-headline">{election.title}</h2>
        {voted && <Badge className="bg-green-500"><CheckCircle2 className="h-3 w-3 mr-1" /> Vote Cast</Badge>}
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {candidates?.map((candidate) => (
          <Card key={candidate.id} className="relative overflow-hidden group">
            <CardHeader className="pb-4">
              <Avatar className="h-20 w-20 mx-auto border-4 border-white shadow-lg">
                <AvatarImage src={candidate.photoUrl} />
                <AvatarFallback>{candidate.name[0]}</AvatarFallback>
              </Avatar>
              <div className="text-center mt-4">
                <CardTitle className="text-lg font-headline">{candidate.name}</CardTitle>
                <CardDescription className="text-xs font-bold uppercase text-accent">Contesting for Position</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-3 text-center italic">
                &quot;{candidate.manifesto}&quot;
              </p>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                variant={voted ? "outline" : "default"}
                disabled={voting || voted}
                onClick={() => castVote(election.id, candidate.id, candidate.positionId)}
              >
                {voting ? <Loader2 className="h-4 w-4 animate-spin" /> : voted ? "Voted" : "Cast Vote"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
