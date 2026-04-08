import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

export async function GET() {
  try {
    const session = await requireAuth();

    const where = session.role === 'ADMIN' || session.role === 'MANAGER'
      ? {}
      : {
          OR: [
            { evaluatorId: session.id },
            { evaluatedId: session.id },
          ],
        };

    const evaluations = await prisma.evaluation.findMany({
      where,
      include: {
        evaluator: {
          select: { id: true, name: true, email: true, role: true, position: true },
        },
        evaluated: {
          select: { id: true, name: true, email: true, role: true, position: true },
        },
        period: true,
        scores: {
          include: { criteria: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(evaluations);
  } catch (error: any) {
    if (error.message === 'No autorizado') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await requireAuth();
    const body = await request.json();
    const { evaluatedId, periodId, type, scores, comments } = body;

    if (!evaluatedId || !periodId) {
      return NextResponse.json(
        { error: 'Empleado evaluado y periodo son requeridos' },
        { status: 400 }
      );
    }

    // Calcular puntuación general ponderada
    let overallScore: number | undefined;
    if (scores && scores.length > 0) {
      let totalWeight = 0;
      let weightedSum = 0;

      for (const s of scores) {
        const criteria = await prisma.evaluationCriteria.findUnique({
          where: { id: s.criteriaId },
        });
        if (criteria) {
          weightedSum += s.score * criteria.weight;
          totalWeight += criteria.weight;
        }
      }

      overallScore = totalWeight > 0 ? weightedSum / totalWeight : undefined;
    }

    const evaluation = await prisma.evaluation.create({
      data: {
        evaluatorId: session.id,
        evaluatedId,
        periodId,
        type: type || 'SUPERVISOR',
        status: scores && scores.length > 0 ? 'COMPLETED' : 'DRAFT',
        overallScore,
        comments,
        completedAt: scores && scores.length > 0 ? new Date() : undefined,
        scores: scores
          ? {
              create: scores.map((s: { criteriaId: string; score: number; comment?: string }) => ({
                criteriaId: s.criteriaId,
                score: s.score,
                comment: s.comment,
              })),
            }
          : undefined,
      },
      include: {
        evaluator: { select: { id: true, name: true, email: true } },
        evaluated: { select: { id: true, name: true, email: true } },
        period: true,
        scores: { include: { criteria: true } },
      },
    });

    return NextResponse.json(evaluation, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autorizado') {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }
    console.error('Error creando evaluación:', error);
    return NextResponse.json({ error: 'Error interno' }, { status: 500 });
  }
}
