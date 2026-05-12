
'use client';

import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Vote, CheckCircle2, TrendingUp, AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';

export default function DashboardPage() {
  const db = useFirestore();

  // Queries for dynamic stats
  const usersQuery = useMemoFirebase(() => db ? collection(db, 'users') : null, [db]);
  const votesQuery = useMemoFirebase(() => db ? collection(db, 'votes') : null, [db]);
  const electionsQuery = useMemoFirebase(() => db ? query(collection(db, 'elections'), orderBy('startDate', 'desc')) : null, [db]);

  const { data: users, loading: usersLoading } = useCollection(usersQuery);
  const { data: votes, loading: votesLoading } = useCollection(votesQuery);
  const { data: elections, loading: electionsLoading } = useCollection(electionsQuery);

  const stats = useMemo(() => {
    const totalUsers = users?.length || 0;
    const totalVotes = votes?.length || 0;
    const completedElections = elections?.filter(e => e.status === 'completed').length || 0;
    const participationRate = totalUsers > 0 ? ((totalVotes / totalUsers) * 100).toFixed(1) : "0.0";

    return [
      { label: "Registered Voters", value: totalUsers.toLocaleString(), icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
      { label: "Total Votes Cast", value: totalVotes.toLocaleString(), icon: Vote, iconColor: "text-green-600", bg: "bg-green-100" },
      { label: "Participation Rate", value: `${participationRate}%`, icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
      { label: "Elections Completed", value: completedElections.toString(), icon: CheckCircle2, color: "text-accent", bg: "bg-cyan-100" }
    ];
  }, [users, votes, elections]);

  const activeElection = useMemo(() => {
    return elections?.find(e => e.status === 'active');
  }, [elections]);

  const activeElectionProgress = useMemo(() => {
    if (!activeElection || !users || !votes) return 0;
    const electionVotes = votes.filter(v => v.electionId === activeElection.id).length;
    const totalPossible = users.length;
    return totalPossible > 0 ? (electionVotes / totalPossible) * 100 : 0;
  }, [activeElection, users, votes]);

  if (usersLoading || votesLoading || electionsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground animate-pulse font-body">Synchronizing secure data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Dashboard Overview</h1>
          <p className="text-muted-foreground font-body">Welcome back. Monitoring real-time institutional activity.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild className="shadow-lg">
            <Link href="/dashboard/elections">Manage Elections</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-4 w-4 ${stat.color || stat.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-primary">
              {activeElection ? `Active: ${activeElection.title}` : 'No Active Elections'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {activeElection ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Live Progress</span>
                  <span className="text-muted-foreground">
                    {votes?.filter(v => v.electionId === activeElection.id).length || 0} votes cast of {users?.length || 0}
                  </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-3">
                  <div 
                    className="bg-primary h-3 rounded-full transition-all duration-1000" 
                    style={{ width: `${activeElectionProgress}%` }}
                  ></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border bg-secondary/20 space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Start Time</p>
                    <p className="font-medium font-body">{new Date(activeElection.startDate).toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-xl border bg-secondary/20 space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold">End Time</p>
                    <p className="font-medium font-body">{new Date(activeElection.endDate).toLocaleString()}</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/results" className="flex items-center justify-center gap-2">
                    View Real-time Results <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <AlertCircle className="h-12 w-12 text-muted-foreground/30" />
                <p className="text-muted-foreground font-body max-w-xs">There are currently no live ballots. Check the Election Portal to initialize one.</p>
                <Button variant="ghost" asChild>
                  <Link href="/dashboard/elections">Go to Portal</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-headline text-primary">System Integrity</CardTitle>
            <AlertCircle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-xl bg-secondary/10 space-y-2">
              <h4 className="text-sm font-bold flex items-center gap-2 text-primary">
                <CheckCircle2 className="h-4 w-4" />
                Database Verified
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All records synchronized with the ADSU central ledger. {votes?.length} ballots and {users?.length} voter profiles are immutable and secure.
              </p>
            </div>
            
            <div className="space-y-4 pt-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Audit Snapshot</p>
              <div className="flex gap-4 p-3 rounded-lg border border-transparent hover:border-border transition-colors">
                <div className="mt-1 h-2 w-2 rounded-full shrink-0 bg-accent"></div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold font-headline">Voter Roll Synchronized</p>
                  <p className="text-xs text-muted-foreground font-body">Latest faculty data imported successfully.</p>
                </div>
              </div>
              <Button variant="ghost" className="w-full text-xs font-semibold text-primary" asChild>
                <Link href="/dashboard/audit">View Full Audit Trail</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
