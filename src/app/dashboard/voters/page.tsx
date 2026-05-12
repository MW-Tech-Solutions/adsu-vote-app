
'use client';

import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, UsersRound, Mail, UserCheck, ShieldCheck, Download } from 'lucide-react';
import { useState } from 'react';
import { toast } from '@/hooks/use-toast';

export default function VotersPage() {
  const db = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');

  const votersQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'users'), orderBy('createdAt', 'desc'), limit(100));
  }, [db]);

  const { data: voters, loading } = useCollection(votersQuery);

  const filteredVoters = voters?.filter(v => 
    v.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.fileNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    toast({
      title: "Export Initiated",
      description: "Voter roll is being prepared for download.",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Voter Management</h1>
          <p className="text-muted-foreground font-body">Monitor registration and status of all eligible voters.</p>
        </div>
        <Button onClick={handleExport} className="flex items-center gap-2 shadow-lg">
          <Download className="h-4 w-4" />
          Export Voter Roll
        </Button>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <CardTitle className="text-xl font-headline flex items-center gap-2">
              <UsersRound className="h-5 w-5 text-accent" />
              Registered Voters
            </CardTitle>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name, email, or file number..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>File Number</TableHead>
                <TableHead>Email Address</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Registration Date</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                [1, 2, 3, 4, 5].map(i => (
                  <TableRow key={i}>
                    <TableCell colSpan={6} className="h-12 animate-pulse bg-secondary/20 rounded-lg m-2"></TableCell>
                  </TableRow>
                ))
              ) : filteredVoters?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                    No voters found matching your search.
                  </TableCell>
                </TableRow>
              ) : (
                filteredVoters?.map((voter) => (
                  <TableRow key={voter.id} className="hover:bg-secondary/10 transition-colors">
                    <TableCell className="font-medium">{voter.name}</TableCell>
                    <TableCell className="font-mono text-xs">{voter.fileNumber || 'N/A'}</TableCell>
                    <TableCell className="text-muted-foreground">{voter.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {voter.role?.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs">
                      {new Date(voter.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 text-green-600 text-[10px] font-bold uppercase">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
