
"use client"

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AnomalyDetectionPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-muted-foreground animate-pulse">Redirecting...</p>
    </div>
  );
}
