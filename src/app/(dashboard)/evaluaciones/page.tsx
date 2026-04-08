'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Eye, ClipboardCheck, TrendingUp, Clock, CheckCircle } from 'lucide-react';
import { formatDate, getStatusLabel, getStatusColor, getScoreColor, formatScore, getScoreLabel } from '@/lib/utils';
import type { Evaluation, DashboardStats } from '@/types';

export default function EvaluacionesPage() {
  const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evalRes, statsRes] = await Promise.all([
          fetch('/api/evaluations'),
          fetch('/api/dashboard/stats'),
        ]);
        const evalData = await evalRes.json();
        const statsData = await statsRes.json();
        setEvaluations(Array.isArray(evalData) ? evalData : []);
        setStats(statsData);
      } catch (error) {
        console.error('Error cargando datos:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Evaluaciones</h2>
          <p className="text-muted-foreground">
            Gestiona las evaluaciones de desempeño de los empleados
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Nueva Evaluación
        </Button>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Evaluaciones</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.totalEvaluations || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats?.completedEvaluations || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats?.pendingEvaluations || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Promedio General</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${getScoreColor(stats?.averageScore || 0)}`}>
              {formatScore(stats?.averageScore || 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              {getScoreLabel(stats?.averageScore || 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabla de evaluaciones */}
      <Card>
        <CardHeader>
          <CardTitle>Listado de Evaluaciones</CardTitle>
          <CardDescription>Todas las evaluaciones realizadas en el periodo activo</CardDescription>
        </CardHeader>
        <CardContent>
          {evaluations.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              No hay evaluaciones registradas aún. Haz clic en "Nueva Evaluación" para comenzar.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Evaluado</TableHead>
                  <TableHead>Evaluador</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Puntuación</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {evaluations.map((evaluation) => (
                  <TableRow key={evaluation.id}>
                    <TableCell className="font-medium">{evaluation.evaluated.name}</TableCell>
                    <TableCell>{evaluation.evaluator.name}</TableCell>
                    <TableCell>{evaluation.type}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(evaluation.status)}>
                        {getStatusLabel(evaluation.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {evaluation.overallScore ? (
                        <span className={getScoreColor(evaluation.overallScore)}>
                          {formatScore(evaluation.overallScore)}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell>{formatDate(evaluation.createdAt)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
