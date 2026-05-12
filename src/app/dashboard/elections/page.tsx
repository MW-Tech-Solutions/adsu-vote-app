
'use client';

import { useCollection } from '@/firebase';
import { useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, Plus, MoreVertical, Vote, ArrowRight, Settings2 } from 'lucide-react';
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500 hover:bg-green-600';
      case 'draft': return 'bg-yellow-500 hover:bg-yellow-600';
      case 'completed': return 'bg-primary hover:bg-primary/90';
      default: return 'bg-slate-500 hover:bg-slate-600';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Election Portal</h1>
          <p className="text-muted-foreground font-body">Browse and participate in institutional ballots.</p>
        </div>
        {isAdmin && (
          <Button asChild className="shadow-lg">
            <Link href="/dashboard/elections/create" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Create New Election
            </Link>
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-64 bg-secondary/20 animate-pulse rounded-xl" />)
        ) : elections?.length === 0 ? (
          <div className="col-span-full py-12 text-center">
            <Vote className="h-12 w-12 mx-auto text-muted-foreground opacity-20 mb-4" />
            <h3 className="text-lg font-semibold">No Elections Found</h3>
            <p className="text-muted-foreground">There are no active or scheduled elections at this time.</p>
          </div>
        ) : (
          elections?.map((election) => (
            <Card key={election.id} className="border-none shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <Badge className={getStatusColor(election.status)}>
                    {election.status.toUpperCase()}
                  </Badge>
                  {isAdmin && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Manage Election</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'active')}>
                          Mark as Active
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'completed')}>
                          Mark as Completed
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusChange(election.id, 'cancelled')} className="text-destructive">
                          Cancel Election
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
                <CardTitle className="text-xl font-headline mt-4">{election.title}</CardTitle>
                <CardDescription className="font-body line-clamp-1">ADSU Academic Leadership 2024</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Starts: {new Date(election.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>Ends: {new Date(election.endDate).toLocaleDateString()}</span>
                </div>
              </CardContent>
              <CardFooter className="bg-secondary/10 p-4">
                <Button asChild className="w-full" variant={election.status === 'active' ? 'default' : 'outline'}>
                  <Link href={`/dashboard/${election.status === 'active' ? 'voting' : 'results'}`} className="flex items-center gap-2">
                    {election.status === 'active' ? 'Participate Now' : 'View Results'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
