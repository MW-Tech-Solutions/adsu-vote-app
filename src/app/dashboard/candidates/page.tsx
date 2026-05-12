import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, Mail, Phone, ExternalLink } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CandidatesPage() {
  const candidates = [
    {
      name: "Prof. Ahmed Musa",
      position: "President",
      dept: "Computer Science",
      img: PlaceHolderImages.find(i => i.id === 'candidate-1')?.imageUrl,
      status: "Verified",
      manifesto: "Driving innovation and research excellence in ADSU leadership."
    },
    {
      name: "Dr. Sarah Paul",
      position: "President",
      dept: "Biological Sciences",
      img: PlaceHolderImages.find(i => i.id === 'candidate-2')?.imageUrl,
      status: "Verified",
      manifesto: "Equality and student welfare at the forefront of our mission."
    },
    {
      name: "Barr. John Okafor",
      position: "Vice President",
      dept: "Law",
      img: PlaceHolderImages.find(i => i.id === 'candidate-3')?.imageUrl,
      status: "Pending Verification",
      manifesto: "Legal transparency and structural reforms for the SUG."
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Candidate Management</h1>
          <p className="text-muted-foreground font-body">Review and manage candidates for all academic positions.</p>
        </div>
        <Button className="flex items-center gap-2 shadow-lg">
          <UserPlus className="h-4 w-4" />
          Nominate New Candidate
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Filter by name or department..." className="pl-10 h-11 border-none bg-secondary/30" />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" className="flex-1 sm:flex-none h-11">Positions</Button>
          <Button variant="outline" className="flex-1 sm:flex-none h-11">Departments</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {candidates.map((candidate, i) => (
          <Card key={i} className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all border-t-4 border-t-primary">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
                  <AvatarImage src={candidate.img} />
                  <AvatarFallback>{candidate.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Badge variant={candidate.status === 'Verified' ? 'default' : 'secondary'} className="bg-accent/10 text-accent border-accent/20">
                  {candidate.status}
                </Badge>
              </div>
              <div className="mt-4 space-y-1">
                <CardTitle className="text-xl font-headline text-primary">{candidate.name}</CardTitle>
                <p className="text-sm font-bold text-accent">{candidate.position}</p>
                <p className="text-xs text-muted-foreground font-body">{candidate.dept}</p>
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
        ))}
      </div>
    </div>
  );
}