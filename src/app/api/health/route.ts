import { NextResponse } from 'next/server';
import { getServiceStatus } from '@/lib/env';

export async function GET() {
  return NextResponse.json({
    service: 'learnbypnx-web',
    status: 'ok',
    integrations: getServiceStatus(),
  });
}
