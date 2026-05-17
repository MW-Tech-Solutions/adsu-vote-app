
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, collection, query, orderBy } from 'firebase/firestore';
import { useAuth, useFirestore, useCollection } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Landmark, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [fileNumber, setFileNumber] = useState('');
  const [role, setRole] = useState('voter');
  const [facultyId, setFacultyId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [loading, setLoading] = useState(false);
  
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();

  // Fetch All Faculties
  const facultiesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'faculties'), orderBy('name'));
  }, [db]);
  const { data: faculties } = useCollection(facultiesQuery);

  // Fetch All Departments
  const departmentsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'departments'), orderBy('name'));
  }, [db]);
  const { data: allDepartments } = useCollection(departmentsQuery);

  // Filtered departments based on selected faculty
  const filteredDepartments = allDepartments?.filter(d => d.facultyId === facultyId) || [];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !db) return;
    if (!facultyId || !departmentId) {
      toast({ variant: "destructive", title: "Missing Information", description: "Please select your faculty and department." });
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Special logic for designated admin email
      const finalRole = email.toLowerCase() === 'muhd.maher4u@gmail.com' ? 'election_admin' : role;

      await setDoc(doc(db, 'users', user.uid), {
        email: email.toLowerCase(),
        name,
        fileNumber,
        role: finalRole,
        facultyId,
        departmentId,
        createdAt: new Date().toISOString(),
      });

      toast({
        title: "Registration successful!",
        description: `Welcome to ADSU Vote System. Account created as ${finalRole.replace('_', ' ')}.`,
      });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <Landmark className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold text-primary font-headline">ADSU Vote</span>
          </Link>
          <h1 className="text-2xl font-bold text-primary font-headline">Create Account</h1>
          <p className="text-muted-foreground font-body">Join the official university voting portal</p>
        </div>

        <Card className="shadow-2xl border-none">
          <form onSubmit={handleRegister}>
            <CardHeader>
              <CardTitle className="text-xl font-headline">Registration Details</CardTitle>
              <CardDescription className="font-body">All fields are required for academic scoping</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Bilkisu Mohammed" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="fileNumber">File Number</Label>
                <Input id="fileNumber" placeholder="ADSU/FILE/2024/001" value={fileNumber} onChange={(e) => setFileNumber(e.target.value)} required />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label>Faculty</Label>
                  <Select onValueChange={(val) => { setFacultyId(val); setDepartmentId(''); }} required>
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
                  <Label>Department</Label>
                  <Select 
                    value={departmentId} 
                    onValueChange={setDepartmentId} 
                    disabled={!facultyId} 
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={facultyId ? "Select Department" : "Choose Faculty First"} />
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
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="bilkisu@adsu.edu.ng" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              
              <div className="space-y-3 pt-2">
                <Label className="font-medium text-sm">Register As</Label>
                <RadioGroup value={role} onValueChange={setRole} className="flex flex-col space-y-1">
                  <div className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-secondary/20 transition-colors">
                    <RadioGroupItem value="voter" id="voter-reg" />
                    <Label htmlFor="voter-reg" className="flex-1 cursor-pointer font-medium">Voter</Label>
                  </div>
                  <div className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-secondary/20 transition-colors">
                    <RadioGroupItem value="candidate" id="candidate-reg" />
                    <Label htmlFor="candidate-reg" className="flex-1 cursor-pointer font-medium">Candidate</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4">
              <Button type="submit" className="w-full h-11 text-base font-semibold" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Register Now'}
              </Button>
              <div className="text-center text-sm font-body">
                Already have an account?{' '}
                <Link href="/login" className="text-primary font-semibold hover:underline">
                  Sign In
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
