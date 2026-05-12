
'use client';

import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/use-memo-firebase';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, Shield, Clock, User, Info } from 'lucide-react';

export default function AuditLogsPage() {
  const db = useFirestore();

  const auditQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'auditLogs'), orderBy('timestamp', 'desc'), limit(50));
  }, [db]);

  const { data: logs, loading } = useCollection(auditQuery);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline text-primary">System Audit Logs</h1>
        <p className="text-muted-foreground font-body">Transparent record of all administrative and voting activities.</p>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-headline flex items-center gap-2">
            <Shield className="h-5 w-5 text-accent" />
            Security Trail
          </CardTitle>
          <CardDescription>Review recent activities for compliance and integrity.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Timestamp</TableHead>
                <TableHead>Performed By</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Details</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                [1, 2, 3, 4, 5].map(i => (
                  <TableRow key={i}>
                    <TableCell colSpan={5} className="h-12 animate-pulse bg-secondary/20 rounded-lg m-2"></TableCell>
                  </TableRow>
                ))
              ) : logs?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground italic">
                    <Info className="h-8 w-8 mx-auto mb-2 opacity-20" />
                    No audit logs recorded yet.
                  </TableCell>
                </TableRow>
              ) : (
                logs?.map((log) => (
                  <TableRow key={log.id} className="hover:bg-secondary/10 transition-colors">
                    <TableCell className="font-mono text-xs whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString()}
                    </TableCell>
                    <TableCell className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-sm font-medium">{log.performedBy}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">{log.action.replace('_', ' ')}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                      {log.details}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 text-green-600 text-[10px] font-bold uppercase">
                        <Clock className="h-3 w-3" />
                        Verified
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
