
import { NextResponse } from 'next/server';

/**
 * Health check endpoint for system monitoring.
 */
export async function GET() {
  return NextResponse.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV
  });
}
