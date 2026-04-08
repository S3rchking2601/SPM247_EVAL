import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth, requireRole } from '@/lib/auth';

export async function GET() {
  try {
    await requireAuth();

    const periods = await prisma.evaluationPeriod.findMany({
      orderBy: { startDate: 'desc' },
    });

    return NextResponse.json(periods);
  } catch (error: any) {
    if (error.message === 'No autorizado') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireRole(['ADMIN', 'MANAGER']);

    const { name, description, startDate, endDate } = await request.json();

    if (!name || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Nombre, fecha inicio y fecha fin son requeridos' },
        { status: 400 }
      );
    }

    const period = await prisma.evaluationPeriod.create({
      data: {
        name,
        description,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    return NextResponse.json(period, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autorizado' || error.message === 'Permisos insuficientes') {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
