import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Vote, ShieldCheck, BarChart3, Fingerprint, Award, Landmark, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <Landmark className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight text-primary font-headline">ADSU Vote System</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</Link>
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" className="hidden sm:inline-flex border-primary text-primary hover:bg-primary/5">
              <Link href="/login">Voter Login</Link>
            </Button>
            <Button asChild className="shadow-xl">
              <Link href="/register">Register to Vote</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section - Reduced height and specific color */}
        <section className="relative w-full py-10 md:py-12 bg-[#E6FFE6] overflow-hidden border-b">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <Image
              src={heroImg?.imageUrl || ''}
              alt="Background"
              fill
              className="object-cover"
              data-ai-hint={heroImg?.imageHint}
            />
          </div>
          <div className="container px-4 md:px-8 relative max-w-7xl mx-auto">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="space-y-3">
                <h1 className="text-3xl font-extrabold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-primary font-headline max-w-3xl mx-auto">
                  Secure Academic <span className="text-accent">Leadership Elections</span>
                </h1>
                <p className="mx-auto max-w-[600px] text-primary/80 md:text-lg font-body leading-relaxed">
                  The official secure voting portal for Adamawa State University. Transparent, immutable, and easy to use.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button asChild size="lg" className="h-12 px-8 text-base font-bold shadow-xl">
                  <Link href="/register" className="flex items-center gap-2">
                    Register Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base text-primary border-primary hover:bg-primary/5 bg-transparent">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 bg-background">
          <div className="container px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <Badge variant="outline" className="border-primary text-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-black">
                Institutional Standard
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">System Features</h2>
              <p className="mt-4 text-muted-foreground md:text-lg font-body max-w-2xl mx-auto">
                Built with security and integrity at its core, ADSU Vote System provides a professional standard for university governance.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Secure Authentication",
                  description: "Robust role-based access for voters and admins using advanced encryption protocols.",
                  icon: Fingerprint
                },
                {
                  title: "Continuous Monitoring",
                  description: "Proactive patterns monitoring to identify and prevent irregularities in real-time.",
                  icon: ShieldCheck
                },
                {
                  title: "Real-time Analytics",
                  description: "Instant visualization of election progress and final results with detailed reporting.",
                  icon: BarChart3
                },
                {
                  title: "Candidate Profiles",
                  description: "In-depth candidate information, qualifications, and manifestos for informed voting.",
                  icon: Award
                },
                {
                  title: "Tamper-proof Ballots",
                  description: "Ensuring ballot integrity and voter confidentiality with encrypted digital trails.",
                  icon: Vote
                },
                {
                  title: "Audit Transparency",
                  description: "Comprehensive activity logging for full accountability and post-election verification.",
                  icon: Landmark
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all bg-white group">
                  <CardHeader>
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="font-headline text-primary text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground font-body leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-12 bg-[#004526] text-white border-t border-white/5">
        <div className="container px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <Landmark className="h-6 w-6 text-accent" />
              <span className="text-xl font-bold font-headline">ADSU Vote System</span>
            </div>
            <p className="text-sm text-white/60 font-body max-w-xs text-center md:text-left">
              The official electronic voting platform of Adamawa State University, ensuring integrity in academic leadership.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-6 text-sm font-medium">
              <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-accent transition-colors">Contact Support</Link>
            </div>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">
              &copy; {new Date().getFullYear()} Adamawa State University. Secure Systems Division.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
