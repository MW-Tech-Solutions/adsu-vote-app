
'use client';

import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Plus, MoreVertical, Vote, ArrowRight, ShieldX, Power, CheckCircle, PauseCircle } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase/auth/use-user';
import { updateElectionStatus } from '@/lib/actions/election';
import { toast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function ElectionsPage() {
  const db = useFirestore();
  const { isAdmin, user } = useUser();

  const electionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'elections'), orderBy('startDate', 'desc'));
  }, [db]);

  const { data: elections, loading } = useCollection(electionsQuery);

  const handleStatusChange = async (electionId: string, status: string) => {
    if (!user) return;
    const result = await updateElectionStatus(electionId, status, user.uid);
    if (result.success) {
      toast({ title: "Status Updated", description: `Election is now ${status}.` });
    } else {
      toast({ variant: "destructive", title: "Update Failed", description: result.error });
    }
  };

  const getElectionStatus = (election: any) => {
    const now = new Date();
    const end = new Date(election.endDate);
    
    if (now > end && election.status !== 'completed' && election.status !== 'cancelled') {
      return 'ended';
    }
    return election.status;
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active': return { color: 'bg-green-500', icon: Power, label: 'Live' };
      case 'ended': return { color: 'bg-primary', icon: CheckCircle, label: 'Ended' };
      case 'draft': return { color: 'bg-yellow-500', icon: Clock, label: 'Draft' };
      case 'completed': return { color: 'bg-primary', icon: CheckCircle, label: 'Closed' };
      case 'suspended': return { color: 'bg-amber-600', icon: PauseCircle, label: 'Suspended' };
      case 'cancelled': return { color: 'bg-destructive', icon: ShieldX, label: 'Cancelled' };
      default: return { color: 'bg-slate-500', icon: Clock, label: status };
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight font-headline text-slate-900">Election Portal</h1>
          <p className="text-slate-500 font-body text-lg mt-1">Official database of current and historical ballots.</p>
        </div>
        {isAdmin && (
          <Button asChild size="lg" className="shadow-xl rounded-xl px-8 h-12">
            <Link href="/dashboard/elections/create" className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Initialize New Election
            </Link>
          </Button>
        )}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-72 bg-slate-200 animate-pulse rounded-2xl" />)
        ) : elections?.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed">
            <Vote className="h-20 w-20 mx-auto text-slate-300 mb-6" />
            <h3 className="text-2xl font-bold text-slate-900">No Elections Found</h3>
            <p className="text-slate-500 max-w-md mx-auto mt-2">The election database is currently empty.</p>
          </div>
        ) : (
          elections?.map((election) => {
            const currentStatus = getElectionStatus(election);
            const config = getStatusConfig(currentStatus);
            return (
              <Card key={election.id} className="group border-none shadow-lg shadow-slate-200/60 overflow-hidden hover:shadow-2xl transition-all duration-300 rounded-3xl bg-white border-t-4" style={{ borderTopColor: `var(--${election.status === 'active' ? 'primary' : 'muted'})` }}>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <Badge className={`${config.color} text-white border-none px-3 py-1 flex items-center gap-1.5`}>
                      <config.icon className="h-3 w-3" />
                      {config.label.toUpperCase()}
                    </Badge>
                    {isAdmin && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-slate-100">
                            <MoreVertical className="h-5 w-5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 rounded-xl shadow-2xl">
                          <DropdownMenuLabel>Lifecycle Controls</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'active')} className="gap-2">
                            <Power className="h-4 w-4 text-green-500" /> Activate Election
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'suspended')} className="gap-2">
                            <PauseCircle className="h-4 w-4 text-amber-600" /> Suspend Voting
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'completed')} className="gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" /> Mark Completed
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'cancelled')} className="text-destructive gap-2 font-bold">
                            <ShieldX className="h-4 w-4" /> Cancel & Archive
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </div>
                  <CardTitle className="text-2xl font-headline mt-6 group-hover:text-primary transition-colors">{election.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-2">
                  <div className="flex items-center gap-3 text-sm text-slate-600 p-3 bg-slate-50 rounded-xl">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="font-medium">Starts: {new Date(election.startDate).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 p-3 bg-slate-50 rounded-xl">
                    <Clock className="h-4 w-4 text-accent" />
                    <span className="font-medium">Ends: {new Date(election.endDate).toLocaleString()}</span>
                  </div>
                </CardContent>
                <CardFooter className="bg-slate-50/50 p-6">
                  <Button asChild className="w-full h-11 rounded-xl shadow-md transition-all group-hover:shadow-lg" variant={currentStatus === 'active' ? 'default' : 'outline'}>
                    <Link href={`/dashboard/${currentStatus === 'active' ? 'voting' : 'results'}`} className="flex items-center gap-2">
                      {currentStatus === 'active' ? 'Enter Voting Booth' : 'View Official Results'}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
