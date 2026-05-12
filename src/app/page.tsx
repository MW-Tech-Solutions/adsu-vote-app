import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Vote, ShieldCheck, BarChart3, Fingerprint, Award, Landmark } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <Landmark className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tight text-primary font-headline">AcadeVote AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</Link>
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" className="hidden sm:inline-flex">
              <Link href="/login">Voter Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Register to Vote</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image
              src={heroImg?.imageUrl || ''}
              alt="Background"
              fill
              className="object-cover"
              data-ai-hint={heroImg?.imageHint}
            />
          </div>
          <div className="container px-4 md:px-8 relative max-w-7xl mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none text-white font-headline">
                  Secure Academic Leadership Elections
                </h1>
                <p className="mx-auto max-w-[700px] text-white/80 md:text-xl font-body">
                  Empowering Adamawa State University with intelligent, transparent, and secure electronic voting.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white border-none px-8 h-12">
                  <Link href="/register">Cast Your Vote Now</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white/10 px-8 h-12 bg-transparent">
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">Core Platform Features</h2>
              <p className="mt-4 text-muted-foreground md:text-lg font-body max-w-2xl mx-auto">
                Built with security and integrity at its core, AcadeVote AI provides a professional standard for university governance.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Secure Authentication",
                  description: "Robust role-based access for voters and admins using military-grade encryption.",
                  icon: Fingerprint
                },
                {
                  title: "AI-Powered Monitoring",
                  description: "Advanced anomaly detection to identify and prevent fraudulent voting patterns in real-time.",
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
                <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-secondary flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-primary">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground font-body">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 bg-primary text-white border-t border-white/10">
        <div className="container px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5" />
            <span className="font-bold font-headline">AcadeVote AI</span>
          </div>
          <p className="text-sm text-white/60 font-body text-center">
            &copy; {new Date().getFullYear()} Adamawa State University. All rights reserved. Secure Electronic Voting System.
          </p>
          <div className="flex gap-4 text-sm font-medium">
            <Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}