import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Vote, ShieldCheck, BarChart3, Fingerprint, Award, Landmark, ArrowRight, CheckCircle2, Users, FileText, Globe } from 'lucide-react';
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
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <Landmark className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary font-headline">ADSU Vote System</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm font-semibold hover:text-primary transition-colors">About</Link>
            <Link href="#features" className="text-sm font-semibold hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-semibold hover:text-primary transition-colors">How it Works</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" className="hidden sm:inline-flex text-primary font-bold">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild className="shadow-xl font-bold px-6">
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full py-10 md:py-14 bg-[#E6FFE6] overflow-hidden border-b">
          <div className="container px-4 md:px-8 relative max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-left">
                <Badge variant="outline" className="border-primary text-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-black bg-white/50">
                  Official Election Portal
                </Badge>
                <h1 className="text-4xl font-black tracking-tighter sm:text-5xl md:text-6xl text-primary font-headline leading-[1.1]">
                  Digital Governance for <span className="text-accent underline decoration-accent/30 decoration-8 underline-offset-4">ADSU Leadership.</span>
                </h1>
                <p className="max-w-[600px] text-primary/80 md:text-xl font-body leading-relaxed">
                  Adamawa State University is leading the way in academic integrity. A secure, transparent, and immutable platform for university elections.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button asChild size="lg" className="h-14 px-10 text-lg font-bold shadow-2xl rounded-2xl">
                    <Link href="/register" className="flex items-center gap-2">
                      Get Registered <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-14 px-10 text-lg text-primary border-primary hover:bg-primary/5 bg-transparent rounded-2xl">
                    <Link href="#how-it-works">Watch Tutorial</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-6 pt-4 text-primary/60">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-sm font-bold">Encrypted Ballots</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-accent" />
                    <span className="text-sm font-bold">Real-time Tally</span>
                  </div>
                </div>
              </div>
              <div className="relative hidden lg:block h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <Image
                  src={heroImg?.imageUrl || 'https://picsum.photos/seed/adsu-main/800/600'}
                  alt="ADSU University"
                  fill
                  className="object-cover"
                  data-ai-hint="university campus"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Digital Section */}
        <section id="about" className="w-full py-16 md:py-24 bg-white">
          <div className="container px-4 md:px-8 max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-primary">Strengthening Democracy at ADSU.</h2>
                <p className="text-muted-foreground text-lg leading-relaxed font-body">
                  The ADSU Vote System was commissioned to eliminate irregularities and provide students and staff with a convenient, secure way to exercise their democratic rights. No more paper ballots, no more long queues, and absolutely no room for manipulation.
                </p>
                <div className="space-y-4">
                  {[
                    "Supporting all faculties: Arts, Science, Agriculture, and more.",
                    "Available 24/7 during the election window from any device.",
                    "Instant verification of voter eligibility via File Number.",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <span className="font-semibold text-primary/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-secondary/30 p-8 rounded-3xl flex flex-col items-center justify-center text-center space-y-2">
                  <Users className="h-10 w-10 text-primary" />
                  <p className="text-2xl font-bold text-primary">100%</p>
                  <p className="text-xs font-bold uppercase text-primary/60">Voter Privacy</p>
                </div>
                <div className="bg-primary p-8 rounded-3xl flex flex-col items-center justify-center text-center space-y-2 text-white">
                  <Globe className="h-10 w-10 text-accent" />
                  <p className="text-2xl font-bold">Secure</p>
                  <p className="text-xs font-bold uppercase text-white/60">Cloud Infrastructure</p>
                </div>
                <div className="bg-accent p-8 rounded-3xl flex flex-col items-center justify-center text-center space-y-2 text-white col-span-2">
                  <BarChart3 className="h-10 w-10" />
                  <p className="text-2xl font-bold">Instant Results</p>
                  <p className="text-xs font-bold uppercase text-white/80">Audit-Ready Statistics</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-16 md:py-24 bg-slate-50 border-y">
          <div className="container px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <Badge variant="outline" className="border-primary text-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px] font-black bg-white">
                Platform Capabilities
              </Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">Engineered for Integrity.</h2>
              <p className="mt-4 text-muted-foreground md:text-lg font-body max-w-2xl mx-auto">
                Modern tools for institutional leadership elections, designed to meet the rigorous standards of Adamawa State University.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Secure Authentication",
                  description: "Verified login via email and File Number ensures that only eligible ADSU voters participate.",
                  icon: Fingerprint
                },
                {
                  title: "Voter Anonymity",
                  description: "Our digital hashing protocols ensure that while your vote is counted, your identity remains secret.",
                  icon: ShieldCheck
                },
                {
                  title: "Real-time Tally",
                  description: "Watch the election progress live. Final results are computed instantly once the window closes.",
                  icon: BarChart3
                },
                {
                  title: "Candidate Central",
                  description: "Review detailed manifestos, academic profiles, and vision statements of all nominated candidates.",
                  icon: Award
                },
                {
                  title: "Immutable Ledger",
                  description: "Once cast, a ballot cannot be edited, deleted, or manipulated by any system administrator.",
                  icon: Vote
                },
                {
                  title: "System Audit Logs",
                  description: "Transparent record of every administrative action for full post-election accountability.",
                  icon: Landmark
                }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all bg-white group rounded-3xl overflow-hidden">
                  <div className="h-2 bg-accent/20 group-hover:bg-accent transition-colors"></div>
                  <CardHeader className="pt-8">
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors shadow-sm">
                      <feature.icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="font-headline text-primary text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-8">
                    <p className="text-muted-foreground font-body leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="w-full py-16 md:py-24 bg-white">
          <div className="container px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter font-headline text-primary">Voting in 4 Simple Steps.</h2>
              <p className="text-muted-foreground mt-2 font-body">The journey from registration to result declaration.</p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Register Account", desc: "Create your profile using your official university File Number.", icon: Users },
                { step: "02", title: "Review Ballot", desc: "Browse candidates and read their manifestos thoroughly.", icon: FileText },
                { step: "03", title: "Cast Your Vote", desc: "Select your preferred candidate in the digital voting booth.", icon: Vote },
                { step: "04", title: "Verify Results", desc: "Access the real-time analytics page once counting begins.", icon: CheckCircle2 },
              ].map((item, i) => (
                <div key={i} className="relative p-6 text-center space-y-4">
                  <div className="h-20 w-20 rounded-full bg-secondary/50 mx-auto flex items-center justify-center border-4 border-white shadow-lg text-primary text-xl font-black">
                    <item.icon className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-accent font-black text-xs uppercase tracking-widest">Step {item.step}</p>
                    <h3 className="text-lg font-bold text-primary font-headline">{item.title}</h3>
                    <p className="text-sm text-muted-foreground font-body">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full py-20 bg-primary text-white text-center">
          <div className="container px-4 md:px-8 max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl font-black font-headline leading-tight">Your Voice Matters. Shape the Future of ADSU.</h2>
            <p className="text-white/70 text-lg font-body">
              Join thousands of students and faculty members in the most advanced voting experience in the region.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent text-white hover:bg-accent/90 h-14 px-12 text-lg font-bold rounded-2xl shadow-2xl">
                <Link href="/register">Create Your Account</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-14 px-12 text-lg font-bold rounded-2xl bg-transparent">
                <Link href="/login">Portal Login</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-16 bg-[#004526] text-white border-t border-white/5">
        <div className="container px-4 md:px-8 grid md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 bg-accent rounded-xl flex items-center justify-center">
                <Landmark className="h-6 w-6 text-primary" />
              </div>
              <span className="text-2xl font-black font-headline tracking-tight">ADSU Vote System</span>
            </div>
            <p className="text-white/60 font-body max-w-md">
              Adamawa State University's official electronic voting platform. Ensuring integrity, transparency, and accountability in every academic leadership transition.
            </p>
            <div className="flex gap-4">
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                <Globe className="h-5 w-5" />
              </div>
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                <ShieldCheck className="h-5 w-5" />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-bold font-headline">Quick Links</h4>
            <ul className="space-y-2 text-white/60 text-sm font-medium">
              <li><Link href="#about" className="hover:text-accent transition-colors">About Portal</Link></li>
              <li><Link href="#features" className="hover:text-accent transition-colors">Features</Link></li>
              <li><Link href="/login" className="hover:text-accent transition-colors">Voter Login</Link></li>
              <li><Link href="/register" className="hover:text-accent transition-colors">Account Registration</Link></li>
            </ul>
          </div>

          <div className="space-y-4 text-right md:text-left">
            <h4 className="text-lg font-bold font-headline">Contact</h4>
            <p className="text-sm text-white/60 font-body leading-relaxed">
              Mubi, Adamawa State,<br /> Nigeria.<br />
              <span className="text-accent">support@adsu.edu.ng</span>
            </p>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em] pt-4">
              &copy; {new Date().getFullYear()} ADSU. Secure Systems Division.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
