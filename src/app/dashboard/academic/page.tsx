
'use client';

import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, addDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { useUser } from '@/firebase/auth/use-user';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Landmark, Trash2, Plus, Loader2, GraduationCap } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function AcademicManagementPage() {
  const { isSuperAdmin } = useUser();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [facName, setFacName] = useState('');
  const [deptName, setDeptName] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('');

  const facultiesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'faculties'), orderBy('name'));
  }, [db]);

  const departmentsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'departments'), orderBy('name'));
  }, [db]);

  const { data: faculties } = useCollection(facultiesQuery);
  const { data: departments } = useCollection(departmentsQuery);

  if (!isSuperAdmin) {
    return (
      <div className="p-12 text-center">
        <h2 className="text-2xl font-bold text-destructive">Restricted Access</h2>
        <p className="text-muted-foreground">Only Super Administrators can manage academic structures.</p>
      </div>
    );
  }

  const addFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !facName) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'faculties'), { name: facName });
      setFacName('');
      toast({ title: "Faculty Added", description: `${facName} has been recorded.` });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    } finally {
      setLoading(false);
    }
  };

  const addDepartment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !deptName || !selectedFaculty) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'departments'), { 
        name: deptName, 
        facultyId: selectedFaculty 
      });
      setDeptName('');
      toast({ title: "Department Added", description: `${deptName} has been recorded.` });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (col: string, id: string) => {
    if (!db || !confirm('Are you sure? This may affect existing registrations.')) return;
    try {
      await deleteDoc(doc(db, col, id));
      toast({ title: "Deleted Successfully" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Academic Structure</h1>
        <p className="text-muted-foreground font-body">Manage Faculties and Departments for HOD and Dean elections.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Faculty Management */}
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Landmark className="h-5 w-5 text-primary" />
              Faculties
            </CardTitle>
            <CardDescription>Add or remove university faculties.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={addFaculty} className="flex gap-2">
              <Input 
                placeholder="Faculty Name (e.g. Science)" 
                value={facName}
                onChange={(e) => setFacName(e.target.value)}
                required
              />
              <Button type="submit" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              </Button>
            </form>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {faculties?.map((fac) => (
                    <TableRow key={fac.id}>
                      <TableCell className="font-medium">{fac.name}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => deleteItem('faculties', fac.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Department Management */}
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Departments
            </CardTitle>
            <CardDescription>Assign departments to specific faculties.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={addDepartment} className="space-y-4">
              <Select onValueChange={setSelectedFaculty} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select Parent Faculty" />
                </SelectTrigger>
                <SelectContent>
                  {faculties?.map(f => (
                    <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Input 
                  placeholder="Department Name" 
                  value={deptName}
                  onChange={(e) => setDeptName(e.target.value)}
                  required
                />
                <Button type="submit" disabled={loading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                </Button>
              </div>
            </form>
            <div className="rounded-md border h-[300px] overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Faculty</TableHead>
                    <TableHead className="w-16"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departments?.map((dept) => (
                    <TableRow key={dept.id}>
                      <TableCell className="font-medium">{dept.name}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {faculties?.find(f => f.id === dept.facultyId)?.name || '...'}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => deleteItem('departments', dept.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
