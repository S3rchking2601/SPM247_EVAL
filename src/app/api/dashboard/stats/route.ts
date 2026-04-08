import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    await requireAuth();

    const [totalEmployees, totalEvaluations, completedEvaluations, pendingEvaluations, activePeriod] =
      await Promise.all([
        prisma.user.count({ where: { active: true } }),
        prisma.evaluation.count(),
        prisma.evaluation.count({ where: { status: 'COMPLETED' } }),
        prisma.evaluation.count({ where: { status: { in: ['DRAFT', 'IN_PROGRESS'] } } }),
        prisma.evaluationPeriod.findFirst({ where: { active: true }, orderBy: { startDate: 'desc' } }),
      ]);

    const avgResult = await prisma.evaluation.aggregate({
      _avg: { overallScore: true },
      where: { status: 'COMPLETED' },
    });

    return NextResponse.json({
      totalEmployees,
      totalEvaluations,
      completedEvaluations,
      pendingEvaluations,
      averageScore: avgResult._avg.overallScore || 0,
      activePeriod,
    });
  } catch (error: any) {
    if (error.message === 'No autorizado') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
