'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, ListChecks } from 'lucide-react';
import type { EvaluationCriteria } from '@/types';

export default function CriteriosPage() {
  const [criteria, setCriteria] = useState<EvaluationCriteria[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/criteria')
      .then((res) => res.json())
      .then((data) => setCriteria(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-muted-foreground">Cargando...</div></div>;
  }

  // Agrupar por categoría
  const categories = [...new Set(criteria.map((c) => c.category))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Criterios de Evaluación</h2>
          <p className="text-muted-foreground">Define los criterios para evaluar a los empleados</p>
        </div>
        <Button><Plus className="mr-2 h-4 w-4" /> Nuevo Criterio</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Criterios Activos</CardTitle>
          <CardDescription>{criteria.length} criterios en {categories.length} categorías</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Criterio</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Peso</TableHead>
                <TableHead>Puntuación Máx.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {criteria.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <ListChecks className="h-4 w-4 text-muted-foreground" />
                      {c.name}
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="outline">{c.category}</Badge></TableCell>
                  <TableCell className="max-w-xs truncate">{c.description || '—'}</TableCell>
                  <TableCell>{c.weight}x</TableCell>
                  <TableCell>{c.maxScore}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
