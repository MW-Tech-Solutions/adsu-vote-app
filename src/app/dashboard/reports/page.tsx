
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Download, TrendingUp, Users, PieChart, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell, Pie, PieChart as RePieChart } from 'recharts';

export default function ReportsPage() {
  const participationData = [
    { faculty: "Arts", rate: 65, color: "hsl(var(--primary))" },
    { faculty: "Science", rate: 82, color: "hsl(var(--accent))" },
    { faculty: "Education", rate: 45, color: "hsl(var(--chart-3))" },
    { faculty: "Management", rate: 77, color: "hsl(var(--chart-4))" },
    { faculty: "Agriculture", rate: 59, color: "hsl(var(--chart-5))" },
  ];

  const genderData = [
    { name: 'Male', value: 55, fill: "hsl(var(--primary))" },
    { name: 'Female', value: 45, fill: "hsl(var(--accent))" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">Election Analytics & Reports</h1>
          <p className="text-muted-foreground font-body">Detailed breakdown of voter demographics and participation.</p>
        </div>
        <Button className="flex items-center gap-2 shadow-lg">
          <Download className="h-4 w-4" />
          Export Full Audit Report (PDF)
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Registered", value: "12,450", icon: Users, trend: "+12% vs last yr" },
          { label: "Active Participation", value: "71.6%", icon: TrendingUp, trend: "Target: 80%" },
          { label: "System Uptime", value: "100%", icon: Activity, trend: "Military-grade" },
          { label: "Reports Generated", value: "24", icon: FileText, trend: "Monthly" }
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-bold uppercase text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-primary opacity-50" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{stat.value}</div>
              <p className="text-[10px] text-accent font-bold mt-1 uppercase tracking-wider">{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-primary flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Faculty Participation Rate (%)
            </CardTitle>
            <CardDescription>Comparison of voter turnout across different university faculties.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={participationData}>
                <XAxis dataKey="faculty" axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                <YAxis axisLine={false} tickLine={false} hide />
                <Tooltip 
                  cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="rate" radius={[6, 6, 0, 0]} barSize={50}>
                  {participationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-primary">Voter Demographics</CardTitle>
            <CardDescription>Registered voter gender distribution.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RePieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <p className="text-xs text-muted-foreground font-bold">Total</p>
              <p className="text-xl font-bold font-headline">12,450</p>
            </div>
          </CardContent>
          <div className="p-6 pt-0 flex justify-center gap-6">
            {genderData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: d.fill }}></div>
                <span className="text-xs font-semibold">{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
