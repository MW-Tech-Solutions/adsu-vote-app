"use client"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, ShieldCheck, Search, Loader2, AlertTriangle, Info } from 'lucide-react';
import { detectVotingAnomalies, type DetectVotingAnomaliesOutput } from '@/ai/flows/detect-voting-anomalies';
import { Badge } from '@/components/ui/badge';

export default function AnomalyDetectionPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectVotingAnomaliesOutput | null>(null);

  const mockData = `
    Election: SUG Presidential Election 2024
    Recent Activity (Last 30 mins):
    - 450 votes cast from IP 192.168.1.50 in 5 minutes.
    - Voter ID ADSU-S-2023-012 tried to cast vote 3 times.
    - Unusual spike in Faculty of Arts (200% higher than average hourly rate).
    - Session timeouts increasing in Remote Center B.
  `;

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const output = await detectVotingAnomalies({
        electionId: "ELEC-2024-001",
        votingActivitySummary: mockData
      });
      setResult(output);
    } catch (error) {
      console.error("AI Analysis failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">AI Anomaly Detection</h1>
        <p className="text-muted-foreground font-body">Intelligent monitoring of election patterns to ensure integrity.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-primary flex items-center gap-2">
              <Search className="h-5 w-5" />
              Live Election Data Feed
            </CardTitle>
            <CardDescription>Current activity summary being monitored</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-secondary/30 rounded-lg border font-mono text-xs whitespace-pre-line leading-relaxed h-64 overflow-y-auto">
              {mockData}
            </div>
            <Button 
              onClick={runAnalysis} 
              disabled={loading} 
              className="w-full h-11 shadow-lg flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing Voting Patterns...
                </>
              ) : (
                <>
                  <ShieldAlert className="h-4 w-4" />
                  Run AI Security Audit
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle className="font-headline text-primary flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              Audit Results
            </CardTitle>
            <CardDescription>AI-generated security assessment</CardDescription>
          </CardHeader>
          <CardContent className="min-h-[300px] flex flex-col">
            {!result && !loading && (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-3 opacity-60">
                <Info className="h-12 w-12 text-muted-foreground" />
                <p className="text-sm font-body">Run a security audit to see analysis results.</p>
              </div>
            )}

            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-4">
                <div className="relative h-16 w-16">
                  <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                </div>
                <p className="text-sm font-medium animate-pulse">Scanning datasets...</p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                {result.isAnomalyDetected ? (
                  <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 text-destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle className="font-headline">Irregularities Detected</AlertTitle>
                    <AlertDescription className="font-body text-xs">
                      The AI system has identified {result.anomalyDetails.length} suspicious activities that require immediate attention.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert className="bg-green-50 border-green-200 text-green-700">
                    <ShieldCheck className="h-4 w-4" />
                    <AlertTitle className="font-headline">System Secure</AlertTitle>
                    <AlertDescription className="font-body text-xs">
                      No significant anomalies or suspicious patterns detected in recent voting activity.
                    </AlertDescription>
                  </Alert>
                )}

                <div className="space-y-3">
                  {result.anomalyDetails.map((anomaly, idx) => (
                    <div key={idx} className="p-4 border rounded-xl bg-background space-y-2 hover:border-primary/50 transition-colors shadow-sm">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm font-headline">{anomaly.type}</h4>
                        <Badge variant={anomaly.severity === 'high' ? 'destructive' : anomaly.severity === 'medium' ? 'default' : 'outline'}>
                          {anomaly.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-body leading-relaxed">{anomaly.description}</p>
                      <div className="pt-2">
                        <p className="text-[10px] font-bold uppercase text-primary mb-1">Recommended Actions:</p>
                        <ul className="text-xs list-disc pl-4 space-y-1 text-muted-foreground">
                          {anomaly.recommendedActions.map((action, i) => (
                            <li key={i}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}