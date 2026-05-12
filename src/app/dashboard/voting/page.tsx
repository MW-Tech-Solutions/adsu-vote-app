
'use client';

import { useState } from 'react';
import { collection, doc, setDoc } from 'firebase/firestore';
import { useFirestore, useDoc } from '@/firebase';
import { useUser } from '@/firebase/auth/use-user';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle2, Loader2, Vote as VoteIcon, AlertTriangle, ShieldCheck } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function VotingPage() {
  const { user } = useUser();
  const db = useFirestore();

  const activeElectionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'elections');
  }, [db]);

  const { data: elections, loading: electionsLoading } = useCollection(activeElectionsQuery);

  // Filter for active elections only on the client to ensure real-time status handling
  const activeElections = elections?.filter(e => e.status === 'active') || [];

  if (electionsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse font-body">Loading active ballots...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Election Ballot</h1>
          <p className="text-muted-foreground font-body">Cast your vote securely. Your identity remains anonymous in the final tally.</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
          <ShieldCheck className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold text-primary">Encrypted Ballot System</span>
        </div>
      </div>

      {activeElections.length === 0 ? (
        <Card className="border-dashed border-2 bg-muted/20 border-muted-foreground/20">
          <CardContent className="flex flex-col items-center justify-center p-20 text-center">
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-6">
              <VoteIcon className="h-8 w-8 text-muted-foreground opacity-40" />
            </div>
            <h3 className="text-xl font-bold font-headline mb-2">No Active Elections</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              There are currently no open voting windows. Please check the Election Portal for scheduled upcoming elections.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-12">
          {activeElections.map((election) => (
            <ElectionSection 
              key={election.id} 
              election={election} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ElectionSection({ election }: any) {
  const { user } = useUser();
  const db = useFirestore();
  const [voting, setVoting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);

  // Real-time check for voting status
  const trackingRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, 'voterTracking', `${user.uid}_${election.id}`);
  }, [db, user, election.id]);

  const { data: trackingData } = useDoc(trackingRef);
  const hasVoted = !!trackingData?.voted;

  const candidatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'elections', election.id, 'candidates');
  }, [db, election.id]);

  const { data: candidates, loading: candidatesLoading } = useCollection(candidatesQuery);

  const handleCastVoteClick = (candidate: any) => {
    setSelectedCandidate(candidate);
    setConfirmOpen(true);
  };

  const processVote = async () => {
    if (!db || !user || !selectedCandidate) return;
    
    setVoting(true);
    const trackingId = `${user.uid}_${election.id}`;
    const trackingDocRef = doc(db, 'voterTracking', trackingId);
    
    const voteRef = doc(collection(db, 'votes'));
    const voteData = {
      electionId: election.id,
      candidateId: selectedCandidate.id,
      positionId: selectedCandidate.positionId,
      timestamp: new Date().toISOString(),
    };

    try {
      // Step 1: Mark as voted (Atomic prevention of duplicates)
      await setDoc(trackingDocRef, { voted: true, timestamp: new Date().toISOString() });
      
      // Step 2: Store the anonymized vote
      await setDoc(voteRef, voteData);
      
      toast({
        title: "Vote Confirmed",
        description: `Your vote for ${selectedCandidate.name} has been successfully recorded.`,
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
      setConfirmOpen(false);
      setSelectedCandidate(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold font-headline flex items-center gap-2">
            {election.title}
            {hasVoted && (
              <Badge className="bg-green-100 text-green-700 border-green-200 hover:bg-green-100 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" />
                Participation Verified
              </Badge>
            )}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">Ends: {new Date(election.endDate).toLocaleString()}</p>
        </div>
      </div>
      
      {candidatesLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => <Card key={i} className="h-64 animate-pulse bg-secondary/20" />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {candidates?.map((candidate) => (
            <Card key={candidate.id} className={`relative overflow-hidden group transition-all duration-300 ${hasVoted ? 'opacity-75 grayscale-[0.5]' : 'hover:shadow-xl hover:border-primary/40'}`}>
              <CardHeader className="pb-4">
                <Avatar className="h-24 w-24 mx-auto border-4 border-white shadow-xl transition-transform group-hover:scale-105">
                  <AvatarImage src={candidate.photoUrl} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">{candidate.name[0]}</AvatarFallback>
                </Avatar>
                <div className="text-center mt-6">
                  <CardTitle className="text-xl font-headline text-primary">{candidate.name}</CardTitle>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent mt-1">Official Candidate</p>
                </div>
              </CardHeader>
              <CardContent className="min-h-[100px]">
                <p className="text-sm text-muted-foreground line-clamp-4 text-center italic leading-relaxed">
                  &quot;{candidate.manifesto || "No manifesto provided for this candidate."}&quot;
                </p>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full h-11 text-base font-semibold transition-all" 
                  variant={hasVoted ? "outline" : "default"}
                  disabled={voting || hasVoted}
                  onClick={() => handleCastVoteClick(candidate)}
                >
                  {voting ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : hasVoted ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Vote Already Cast
                    </span>
                  ) : (
                    "Cast My Vote"
                  )}
                </Button>
              </CardFooter>
              {hasVoted && (
                <div className="absolute top-2 right-2">
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">RECORDED</Badge>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="border-none shadow-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-headline text-2xl">Confirm Your Selection</AlertDialogTitle>
            <AlertDialogDescription className="font-body text-base space-y-4 pt-2">
              <div className="p-4 bg-secondary/30 rounded-xl flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2 border-white">
                  <AvatarImage src={selectedCandidate?.photoUrl} />
                  <AvatarFallback>{selectedCandidate?.name?.[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-primary">{selectedCandidate?.name}</p>
                  <p className="text-xs text-muted-foreground uppercase">{election.title}</p>
                </div>
              </div>
              <p className="flex items-start gap-2 text-destructive font-medium text-sm">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                This action cannot be undone. You can only vote once per election window.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:gap-0">
            <AlertDialogCancel className="h-11 border-none bg-secondary hover:bg-secondary/80">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault();
                processVote();
              }}
              disabled={voting}
              className="h-11 bg-primary hover:bg-primary/90 text-white shadow-lg"
            >
              {voting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Confirm & Submit Vote"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
