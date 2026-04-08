import { NextResponse } from 'next/server';
import { getSession, clearSession } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ user: session });
  } catch {
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    await clearSession();
    return NextResponse.json({ message: 'Session closed' });
  } catch {
    return NextResponse.json({ error: 'Error closing session' }, { status: 500 });
  }
}
