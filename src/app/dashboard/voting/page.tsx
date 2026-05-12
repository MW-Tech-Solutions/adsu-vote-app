
"use client"

import { useState } from 'react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { useFirestore, useDoc } from '@/firebase';
import { useUser } from '@/firebase/auth/use-user';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CheckCircle2, Loader2, Vote as VoteIcon, ShieldCheck, Lock, AlertCircle } from 'lucide-react';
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
  const { user, userData } = useUser();
  const db = useFirestore();

  const activeElectionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return collection(db, 'elections');
  }, [db]);

  const { data: elections, loading: electionsLoading } = useCollection(activeElectionsQuery);
  
  // Filter for active elections that haven't expired yet
  const activeElections = elections?.filter(e => {
    const isStatusActive = e.status === 'active';
    const isNotExpired = new Date(e.endDate) > new Date();
    return isStatusActive && isNotExpired;
  }) || [];

  if (electionsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse font-body">Establishing secure connection...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight font-headline text-primary">Digital Ballot</h1>
          <p className="text-muted-foreground font-body text-lg">Your vote is private, encrypted, and immutable.</p>
        </div>
        <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 px-6 py-3 rounded-2xl shadow-sm">
          <Lock className="h-5 w-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60 leading-none">Status</span>
            <span className="text-sm font-bold text-primary">Anonymized Session</span>
          </div>
        </div>
      </div>

      {!userData?.facultyId || !userData?.departmentId ? (
        <Card className="border-none shadow-xl bg-amber-50 rounded-3xl">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center space-y-4">
            <AlertCircle className="h-12 w-12 text-amber-600" />
            <h3 className="text-xl font-bold text-amber-900">Incomplete Profile</h3>
            <p className="text-amber-700 max-w-sm">
              Your Faculty and Department must be set to access scoped elections. Please update your settings.
            </p>
          </CardContent>
        </Card>
      ) : activeElections.length === 0 ? (
        <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden">
          <CardContent className="flex flex-col items-center justify-center p-20 text-center">
            <div className="h-24 w-24 bg-secondary/50 rounded-full flex items-center justify-center mb-8 border-4 border-white shadow-inner">
              <VoteIcon className="h-10 w-10 text-primary opacity-30" />
            </div>
            <h3 className="text-2xl font-bold font-headline mb-3 text-primary">No Active Polls</h3>
            <p className="text-muted-foreground max-w-sm text-base leading-relaxed">
              The institutional voting booths are currently closed for your academic unit.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-16">
          {activeElections.map((election) => (
            <ElectionSection 
              key={election.id} 
              election={election} 
              userData={userData}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ElectionSection({ election, userData }: any) {
  const { user } = useUser();
  const db = useFirestore();
  const [voting, setVoting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);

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

  const { data: allCandidates, loading: candidatesLoading } = useCollection(candidatesQuery);

  // Apply Strict Scoping Logic
  const candidates = allCandidates?.filter(candidate => {
    if (election.type === 'dean') {
      return candidate.facultyId === userData.facultyId;
    }
    if (election.type === 'hod') {
      return candidate.departmentId === userData.departmentId;
    }
    return true; // General election shows all
  }) || [];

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
      facultyId: userData.facultyId,
      departmentId: userData.departmentId,
      timestamp: new Date().toISOString(),
    };

    try {
      await Promise.all([
        setDoc(trackingDocRef, { voted: true, timestamp: new Date().toISOString() }),
        setDoc(voteRef, voteData)
      ]);
      
      toast({
        title: "Ballot Recorded",
        description: "Your selection has been securely added to the ledger.",
      });
    } catch (e: any) {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: voteRef.path,
        operation: 'create',
        requestResourceData: voteData,
      }));
    } finally {
      setVoting(false);
      setConfirmOpen(false);
      setSelectedCandidate(null);
    }
  };

  if (candidates.length === 0 && !candidatesLoading) {
    return null; // Don't show election section if no candidates match voter's scope
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b-2 border-primary/10 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-accent text-white border-none rounded-lg px-3 py-1 text-[10px] font-black tracking-widest">
              {election.type?.toUpperCase()} ELECTION
            </Badge>
            <Badge variant="outline" className="text-primary border-primary/20 font-bold">
              {election.type === 'hod' ? 'Departmental' : election.type === 'dean' ? 'Faculty-wide' : 'General'}
            </Badge>
          </div>
          <h2 className="text-3xl font-black font-headline text-primary flex items-center gap-3">
            {election.title}
            {hasVoted && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-white text-[10px] font-bold shadow-lg">
                <CheckCircle2 className="h-3 w-3" />
                BALLOT CONFIRMED
              </div>
            )}
          </h2>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary opacity-50" />
            Scoped to: {election.type === 'hod' ? 'Your Department' : election.type === 'dean' ? 'Your Faculty' : 'University'}
          </p>
        </div>
      </div>
      
      {candidatesLoading ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => <div key={i} className="h-80 animate-pulse bg-slate-100 rounded-3xl" />)}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {candidates?.map((candidate) => (
            <Card key={candidate.id} className={`relative overflow-hidden group transition-all duration-500 border-none shadow-lg rounded-3xl bg-white ${hasVoted ? 'opacity-60 scale-95' : 'hover:shadow-2xl hover:-translate-y-2'}`}>
              <div className="h-2 bg-primary group-hover:bg-accent transition-colors" />
              <CardHeader className="pb-6 pt-10">
                <div className="relative mx-auto">
                  <Avatar className="h-32 w-32 border-8 border-slate-50 shadow-2xl transition-transform group-hover:scale-110">
                    <AvatarImage src={candidate.photoUrl} className="object-cover" />
                    <AvatarFallback className="bg-primary/5 text-primary text-3xl font-black">{candidate.name[0]}</AvatarFallback>
                  </Avatar>
                  {!hasVoted && (
                    <div className="absolute -bottom-2 -right-2 bg-accent text-white p-2 rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform">
                      <VoteIcon className="h-4 w-4" />
                    </div>
                  )}
                </div>
                <div className="text-center mt-8">
                  <CardTitle className="text-2xl font-black text-primary font-headline tracking-tight">{candidate.name}</CardTitle>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mt-2">Verified Candidate</p>
                </div>
              </CardHeader>
              <CardContent className="min-h-[120px] px-8">
                <p className="text-sm text-slate-500 line-clamp-4 text-center italic leading-relaxed font-medium">
                  &quot;{candidate.manifesto || "Promising a transparent and inclusive academic leadership for all students."}&quot;
                </p>
              </CardContent>
              <CardFooter className="p-8">
                <Button 
                  className={`w-full h-14 text-lg font-bold rounded-2xl transition-all shadow-xl ${hasVoted ? 'bg-slate-100 text-slate-400' : 'bg-gradient-to-br from-primary to-[hsl(var(--sidebar-background))] text-white hover:brightness-110'}`} 
                  variant={hasVoted ? "ghost" : "default"}
                  disabled={voting || hasVoted}
                  onClick={() => handleCastVoteClick(candidate)}
                >
                  {voting ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : hasVoted ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5" />
                      Vote Cast
                    </span>
                  ) : (
                    "Select Candidate"
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent className="border-none shadow-2xl rounded-3xl p-8 max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-black text-3xl text-primary font-headline text-center">Final Confirmation</AlertDialogTitle>
            <div className="pt-6 pb-2">
              <div className="p-6 bg-primary/5 rounded-3xl flex flex-col items-center gap-4 border border-primary/10">
                <Avatar className="h-24 w-24 border-4 border-white shadow-md">
                  <AvatarImage src={selectedCandidate?.photoUrl} />
                  <AvatarFallback className="bg-primary text-white font-bold text-2xl">{selectedCandidate?.name?.[0]}</AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <p className="font-black text-2xl text-primary">{selectedCandidate?.name}</p>
                  <p className="text-[10px] font-bold text-accent uppercase tracking-widest mt-1">Candidate for {election.title}</p>
                </div>
              </div>
            </div>
            <AlertDialogDescription className="text-slate-600 font-medium text-center text-sm leading-relaxed pt-2">
              Your vote will be securely encrypted and added to the tally. This action is **permanent** and cannot be revoked.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex flex-col gap-4 mt-8 sm:flex-col-reverse">
            <AlertDialogCancel className="h-12 border-none bg-slate-100 text-slate-600 font-bold rounded-xl w-full hover:bg-slate-200">
              Go Back
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={(e) => {
                e.preventDefault();
                processVote();
              }}
              disabled={voting}
              className="h-14 bg-gradient-to-br from-primary to-[hsl(var(--sidebar-background))] text-white font-bold rounded-xl w-full shadow-lg shadow-primary/20 hover:brightness-110"
            >
              {voting ? <Loader2 className="h-6 w-6 animate-spin" /> : "Confirm My Choice"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
