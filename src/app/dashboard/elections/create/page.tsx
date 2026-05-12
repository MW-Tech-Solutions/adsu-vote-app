
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase/auth/use-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Landmark, Loader2, ArrowLeft, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import { createElection } from '@/lib/actions/election';

export default function CreateElectionPage() {
  const { user, isAdmin } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    startDate: '',
    endDate: '',
    status: 'draft' as const,
    type: 'general' as const,
  });

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <h2 className="text-2xl font-bold text-destructive">Access Denied</h2>
        <p className="text-muted-foreground">You do not have permission to create elections.</p>
        <Button asChild className="mt-4">
          <Link href="/dashboard">Return to Dashboard</Link>
        </Button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      const result = await createElection({
        ...formData,
        createdBy: user.uid,
      });

      if (result.success) {
        toast({
          title: "Election Created",
          description: `"${formData.title}" has been successfully initialized as a draft.`,
        });
        router.push('/dashboard/elections');
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Creation Failed",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/elections">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Initialize Election</h1>
          <p className="text-muted-foreground font-body">Set the parameters for a new academic ballot.</p>
        </div>
      </div>

      <Card className="border-none shadow-xl">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline">Election Parameters</CardTitle>
            <CardDescription>Define the window, type, and status of the election.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Election Title</Label>
              <Input 
                id="title" 
                placeholder="e.g., 2024 Dean and HOD Elections" 
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Election Type</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(v: any) => setFormData({ ...formData, type: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General University Election</SelectItem>
                    <SelectItem value="dean">Dean of Faculty Election</SelectItem>
                    <SelectItem value="hod">Head of Department (HOD) Election</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Initial Status</Label>
                <Select 
                  value={formData.status} 
                  onValueChange={(v: any) => setFormData({ ...formData, status: v })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft (Private)</SelectItem>
                    <SelectItem value="active">Active (Immediate Start)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date & Time</Label>
                <Input 
                  id="startDate" 
                  type="datetime-local" 
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date & Time</Label>
                <Input 
                  id="endDate" 
                  type="datetime-local" 
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  required
                />
              </div>
            </div>
            
            <div className="p-4 bg-primary/5 rounded-xl flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-primary mt-0.5" />
              <div className="text-xs space-y-1">
                <p className="font-bold text-primary uppercase">Scoping Info</p>
                <p className="text-muted-foreground leading-relaxed">
                  Choosing "Dean" or "HOD" will automatically segment candidates by faculty and department respectively during the voting process.
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-secondary/10 flex justify-end gap-3">
            <Button variant="outline" type="button" asChild>
              <Link href="/dashboard/elections">Cancel</Link>
            </Button>
            <Button type="submit" disabled={loading} className="px-8 shadow-lg">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Create Election'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
