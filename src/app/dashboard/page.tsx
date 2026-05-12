import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Vote, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { label: "Registered Voters", value: "12,450", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Votes Cast", value: "8,922", icon: Vote, iconColor: "text-green-600", bg: "bg-green-100" },
    { label: "Participation Rate", value: "71.6%", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-100" },
    { label: "Elections Completed", value: "4", icon: CheckCircle2, color: "text-accent", bg: "bg-cyan-100" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Dashboard Overview</h1>
          <p className="text-muted-foreground font-body">Welcome back, Ahmed. Here is the latest election status.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild className="shadow-lg">
            <Link href="/dashboard/elections">View Active Elections</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-4 w-4 ${stat.color || stat.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Active Election: SUG Presidential Election 2024</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Live Progress</span>
                <span className="text-muted-foreground">8,922 votes cast of 12,450</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '71.6%' }}></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border bg-secondary/20 space-y-1">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Start Time</p>
                  <p className="font-medium font-body">08:00 AM, May 24</p>
                </div>
                <div className="p-4 rounded-xl border bg-secondary/20 space-y-1">
                  <p className="text-xs text-muted-foreground uppercase font-semibold">End Time</p>
                  <p className="font-medium font-body">06:00 PM, May 24</p>
                </div>
              </div>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard/results" className="flex items-center justify-center gap-2">
                  View Real-time Results <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-md bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-headline text-primary">Recent Notifications</CardTitle>
            <AlertTriangle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: "Anomaly Detected", desc: "Suspicious volume spike detected in Faculty of Science.", time: "2m ago", type: "alert" },
              { title: "New Candidate Verified", desc: "Prof. John Doe has been approved for Dean position.", time: "45m ago", type: "info" },
              { title: "Election Update", desc: "Voting time extended by 1 hour for remote centers.", time: "2h ago", type: "info" }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-secondary/20 transition-colors cursor-pointer border border-transparent hover:border-border">
                <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${item.type === 'alert' ? 'bg-destructive' : 'bg-accent'}`}></div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold font-headline">{item.title}</p>
                  <p className="text-xs text-muted-foreground font-body">{item.desc}</p>
                  <p className="text-[10px] text-muted-foreground/60">{item.time}</p>
                </div>
              </div>
            ))}
            <Button variant="ghost" className="w-full text-xs font-semibold text-primary" asChild>
              <Link href="/dashboard/notifications">View All Notifications</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}