
"use client"

import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Users, Award, Landmark, TrendingUp, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { useState, useMemo } from 'react';
import { useUser } from '@/firebase/auth/use-user';

export default function ResultsPage() {
  const db = useFirestore();
  const { userData, isAdmin } = useUser();

  // 1. Fetch all elections that are either active or completed
  const electionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'elections'), where('status', 'in', ['active', 'completed']));
  }, [db]);

  const { data: elections, loading: electionsLoading } = useCollection(electionsQuery);
  const selectedElection = elections?.[0]; // Prototype: auto-select first one

  // 2. Fetch all candidates for the selected election
  const candidatesQuery = useMemoFirebase(() => {
    if (!db || !selectedElection) return null;
    return collection(db, 'elections', selectedElection.id, 'candidates');
  }, [db, selectedElection]);

  const { data: allCandidates, loading: candidatesLoading } = useCollection(candidatesQuery);

  // 3. Fetch all votes for the selected election
  const votesQuery = useMemoFirebase(() => {
    if (!db || !selectedElection) return null;
    return query(collection(db, 'votes'), where('electionId', '==', selectedElection.id));
  }, [db, selectedElection]);

  const { data: allVotes, loading: votesLoading } = useCollection(votesQuery);

  // 4. Compute Results with Strict Scoping
  const results = useMemo(() => {
    if (!allCandidates || !allVotes || !userData) return [];

    // Filter candidates based on user scope if not admin
    const filteredCandidates = allCandidates.filter(c => {
      if (isAdmin) return true;
      if (selectedElection?.type === 'dean') return c.facultyId === userData.facultyId;
      if (selectedElection?.type === 'hod') return c.departmentId === userData.departmentId;
      return true;
    });

    // Filter votes to match the scoped candidates
    const candidateIds = new Set(filteredCandidates.map(c => c.id));
    const scopedVotes = allVotes.filter(v => candidateIds.has(v.candidateId));

    const tally: Record<string, number> = {};
    scopedVotes.forEach(vote => {
      tally[vote.candidateId] = (tally[vote.candidateId] || 0) + 1;
    });

    const colors = [
      'hsl(var(--primary))',
      'hsl(var(--accent))',
      'hsl(var(--chart-3))',
      'hsl(var(--chart-4))',
      'hsl(var(--chart-5))'
    ];

    return filteredCandidates.map((c, i) => ({
      name: c.name,
      votes: tally[c.id] || 0,
      color: colors[i % colors.length]
    })).sort((a, b) => b.votes - a.votes);
  }, [allCandidates, allVotes, userData, isAdmin, selectedElection]);

  const totalVotes = useMemo(() => results.reduce((sum, item) => sum + item.votes, 0), [results]);
  const leadingCandidate = results[0];

  if (electionsLoading || candidatesLoading || votesLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!selectedElection) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed">
        <Landmark className="h-16 w-16 mx-auto text-muted-foreground opacity-20 mb-4" />
        <h3 className="text-xl font-bold">No Election Data Available</h3>
        <p className="text-muted-foreground">Active or completed elections will appear here once votes are cast.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Live Tally & Analytics</h1>
          <p className="text-muted-foreground font-body">
            {selectedElection.title} — {isAdmin ? 'Global Administrator View' : 'Your Scoped Results'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-3 py-1 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {selectedElection.status === 'active' ? 'LIVE COUNTING' : 'OFFICIAL FINAL'}
          </Badge>
          <button onClick={() => window.location.reload()} className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <RefreshCw className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      {!isAdmin && (
        <div className="p-4 bg-primary/5 border rounded-2xl flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-primary mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Per institutional policy, you are viewing results scoped to your <strong>{selectedElection.type === 'hod' ? 'Department' : 'Faculty'}</strong>. 
            Global results are restricted to Election Administrators only.
          </p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Chart */}
        <Card className="md:col-span-2 border-none shadow-xl overflow-hidden rounded-3xl bg-white">
          <CardHeader className="bg-primary text-white p-8">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-headline">Vote Distribution</CardTitle>
                <CardDescription className="text-white/70">Visualizing candidate standing based on verified ballots</CardDescription>
              </div>
              <TrendingUp className="h-8 w-8 text-accent opacity-50" />
            </div>
          </CardHeader>
          <CardContent className="pt-10 px-8 pb-8">
            {results.length === 0 ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4">
                <Users className="h-12 w-12 text-slate-200" />
                <p className="text-slate-400">No scoped results available yet.</p>
              </div>
            ) : (
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={results} layout="vertical" margin={{ top: 0, right: 40, left: 100, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      type="category" 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      width={100}
                      style={{ fontSize: '11px', fontWeight: 'bold' }}
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="votes" radius={[0, 8, 8, 0]} barSize={45}>
                      {results.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats Sidebar */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg rounded-3xl bg-white border-l-8 border-l-accent">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Total Verified Votes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-extrabold font-headline text-primary">{totalVotes.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-2 font-medium">Participation within your academic scope</p>
            </CardContent>
          </Card>

          {leadingCandidate && leadingCandidate.votes > 0 && (
            <Card className="border-none shadow-lg rounded-3xl bg-primary text-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-white/70 flex items-center gap-2">
                  <Award className="h-4 w-4 text-accent" />
                  Current Frontrunner
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-headline">{leadingCandidate.name}</div>
                <div className="mt-4 p-3 bg-white/10 rounded-xl flex items-center justify-between">
                  <span className="text-xs font-medium">Margin: {results[1] ? (leadingCandidate.votes - results[1].votes) : leadingCandidate.votes} votes</span>
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-none shadow-lg rounded-3xl bg-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-headline text-primary">Detailed Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {results.map((candidate, idx) => {
                const percentage = totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(1) : '0.0';
                return (
                  <div key={idx} className="group">
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-bold text-slate-700">{candidate.name}</span>
                      <span className="text-primary font-black">{percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="h-full transition-all duration-1000 ease-out" 
                        style={{ width: `${percentage}%`, backgroundColor: candidate.color }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-1 text-[10px] font-bold text-slate-400 uppercase">
                      <span>{candidate.votes.toLocaleString()} votes</span>
                      {idx === 0 && candidate.votes > 0 && <span className="text-accent">Winning</span>}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
