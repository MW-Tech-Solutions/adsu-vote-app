"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { RefreshCw, Users, Award, Landmark } from 'lucide-react';

export default function ResultsPage() {
  const data = [
    { name: "Prof. Ahmed Musa", votes: 3450, color: "hsl(var(--primary))" },
    { name: "Dr. Sarah Paul", votes: 2980, color: "hsl(var(--accent))" },
    { name: "Barr. John Okafor", votes: 1560, color: "hsl(var(--chart-3))" },
    { name: "Engr. Fatima Bello", votes: 932, color: "hsl(var(--chart-4))" },
  ];

  const totalVotes = data.reduce((sum, item) => sum + item.votes, 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Live Election Results</h1>
          <p className="text-muted-foreground font-body">SUG Presidential Election 2024 - Real-time Tally</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20 px-3 py-1 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Live Updates
          </Badge>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <RefreshCw className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 border-none shadow-md overflow-hidden">
          <CardHeader className="bg-primary text-white">
            <CardTitle className="font-headline">Vote Distribution</CardTitle>
            <CardDescription className="text-white/70">Candidate standing by total votes cast</CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    width={120}
                    style={{ fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                  <Bar dataKey="votes" radius={[0, 4, 4, 0]} barSize={40}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Total Participation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-headline">{totalVotes.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Verified Votes Cast</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-headline text-primary">Candidate Standings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.map((candidate, idx) => {
                const percentage = ((candidate.votes / totalVotes) * 100).toFixed(1);
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">{candidate.name}</span>
                      <span className="text-primary font-bold">{percentage}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div 
                        className="h-2 rounded-full transition-all duration-1000" 
                        style={{ width: `${percentage}%`, backgroundColor: candidate.color }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-muted-foreground uppercase font-bold">
                      <span>{candidate.votes.toLocaleString()} votes</span>
                      <span className={idx === 0 ? "text-accent" : ""}>{idx === 0 ? "Leading" : ""}</span>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}