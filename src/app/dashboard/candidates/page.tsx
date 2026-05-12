
'use client';

import { useCollection, useFirestore } from '@/firebase';
import { collection, query, collectionGroup, addDoc, orderBy } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, Mail, Phone, ExternalLink, Loader2, Info, Landmark, GraduationCap } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useUser } from '@/firebase/auth/use-user';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export default function CandidatesPage() {
  const db = useFirestore();
  const { isAdmin } = useUser();
  const [searchTerm, setSearchTerm] = useState('');
  const [isNominationOpen, setIsNominationOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Selection states for nomination form
  const [selectedFaculty, setSelectedFaculty] = useState('');

  // Fetch all elections to link candidates
  const electionsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'elections'));
  }, [db]);
  const { data: elections } = useCollection(electionsQuery);

  // Fetch Faculties & Departments for nomination scoping
  const facultiesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'faculties'), orderBy('name'));
  }, [db]);
  const { data: faculties } = useCollection(facultiesQuery);

  const departmentsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'departments'), orderBy('name'));
  }, [db]);
  const { data: allDepartments } = useCollection(departmentsQuery);

  const filteredDepartments = allDepartments?.filter(d => d.facultyId === selectedFaculty) || [];

  // Fetch all candidates across all elections
  const candidatesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collectionGroup(db, 'candidates'));
  }, [db]);

  const { data: candidates, loading } = useCollection(candidatesQuery);

  const filteredCandidates = candidates?.filter(c => 
    c.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNominate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    const formData = new FormData(e.currentTarget);
    const electionId = formData.get('electionId') as string;
    const name = formData.get('name') as string;
    const position = formData.get('position') as string;
    const manifesto = formData.get('manifesto') as string;
    const facultyId = formData.get('facultyId') as string;
    const departmentId = formData.get('departmentId') as string;

    if (!electionId || !facultyId) {
      toast({ variant: "destructive", title: "Error", description: "Please complete the scoping information." });
      return;
    }

    setSubmitting(true);
    try {
      const candidateRef = collection(db, 'elections', electionId, 'candidates');
      await addDoc(candidateRef, {
        name,
        positionId: position,
        manifesto,
        facultyId,
        departmentId,
        voteCount: 0,
        createdAt: new Date().toISOString(),
      });

      toast({ title: "Candidate Nominated", description: `${name} has been added to the ballot.` });
      setIsNominationOpen(false);
      setSelectedFaculty('');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Failed", description: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Candidate Registry</h1>
          <p className="text-muted-foreground font-body">Real-time database of all nominated academic participants.</p>
        </div>
        
        {isAdmin && (
          <Dialog open={isNominationOpen} onOpenChange={setIsNominationOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2 shadow-lg">
                <UserPlus className="h-4 w-4" />
                Nominate New Candidate
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <form onSubmit={handleNominate}>
                <DialogHeader>
                  <DialogTitle>Nominate Candidate</DialogTitle>
                  <DialogDescription>Add a verified participant to an active election window.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="electionId">Select Election</Label>
                      <Select name="electionId" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Election..." />
                        </SelectTrigger>
                        <SelectContent>
                          {elections?.map(e => (
                            <SelectItem key={e.id} value={e.id}>{e.title}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" placeholder="Bilkisu Mohammed" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Faculty Scoping</Label>
                      <Select name="facultyId" onValueChange={setSelectedFaculty} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Faculty" />
                        </SelectTrigger>
                        <SelectContent>
                          {faculties?.map(f => (
                            <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Dept. Scoping (Optional)</Label>
                      <Select name="departmentId" disabled={!selectedFaculty}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Dept." />
                        </SelectTrigger>
                        <SelectContent>
                          {filteredDepartments.map(d => (
                            <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="position">Contested Position</Label>
                    <Input id="position" name="position" placeholder="e.g. Dean of Science" required />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="manifesto">Manifesto Summary</Label>
                    <textarea 
                      id="manifesto" 
                      name="manifesto" 
                      placeholder="Share candidate's vision..."
                      className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm" 
                      required 
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={submitting}>
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Finalize Nomination"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search candidates by name..." 
            className="pl-10 h-11 border-none bg-secondary/30" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          [1, 2, 3].map(i => <div key={i} className="h-80 bg-slate-100 animate-pulse rounded-2xl" />)
        ) : filteredCandidates?.length === 0 ? (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed">
            <Info className="h-16 w-16 mx-auto text-muted-foreground opacity-20 mb-4" />
            <h3 className="text-xl font-bold">No Candidates Found</h3>
            <p className="text-muted-foreground">Search results or the registry is currently empty.</p>
          </div>
        ) : (
          filteredCandidates?.map((candidate, i) => (
            <Card key={i} className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all border-t-4 border-t-primary">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                    <AvatarImage src={candidate.photoUrl} />
                    <AvatarFallback className="bg-primary/5 text-primary text-2xl font-black">{candidate.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                      Verified
                    </Badge>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
                      {faculties?.find(f => f.id === candidate.facultyId)?.name || 'Faculty'}
                    </span>
                  </div>
                </div>
                <div className="mt-4 space-y-1">
                  <CardTitle className="text-xl font-headline text-primary">{candidate.name}</CardTitle>
                  <p className="text-sm font-bold text-accent">{candidate.positionId}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground font-body line-clamp-3 italic">
                  &quot;{candidate.manifesto}&quot;
                </p>
              </CardContent>
              <CardFooter className="bg-secondary/20 p-4 flex gap-2">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full bg-white hover:bg-primary hover:text-white">
                  <Mail className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full bg-white hover:bg-primary hover:text-white">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="flex-1 h-9 text-xs flex items-center gap-2 group-hover:bg-primary group-hover:text-white transition-colors">
                  View Full Profile <ExternalLink className="h-3 w-3" />
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
