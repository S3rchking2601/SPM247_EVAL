// ==========================================
// Script de Semilla (Seed) de Base de Datos
// SPM247 Evaluaciones - VPM Solutions
// ==========================================

import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Crear departamentos
  const departments = await Promise.all([
    prisma.department.upsert({
      where: { name: 'Tecnología' },
      update: {},
      create: { name: 'Tecnología', description: 'Departamento de Tecnología e Informática' },
    }),
    prisma.department.upsert({
      where: { name: 'Recursos Humanos' },
      update: {},
      create: { name: 'Recursos Humanos', description: 'Departamento de Gestión de Talento Humano' },
    }),
    prisma.department.upsert({
      where: { name: 'Operaciones' },
      update: {},
      create: { name: 'Operaciones', description: 'Departamento de Operaciones y Logística' },
    }),
    prisma.department.upsert({
      where: { name: 'Ventas' },
      update: {},
      create: { name: 'Ventas', description: 'Departamento de Ventas y Comercialización' },
    }),
    prisma.department.upsert({
      where: { name: 'Administración' },
      update: {},
      create: { name: 'Administración', description: 'Departamento de Administración General' },
    }),
  ]);

  console.log(`✅ ${departments.length} departamentos creados`);

  // Crear usuario administrador
  const hashedPassword = await bcrypt.hash('Admin123!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@vpmsolutions.com' },
    update: {},
    create: {
      email: 'admin@vpmsolutions.com',
      password: hashedPassword,
      name: 'Administrador del Sistema',
      role: Role.ADMIN,
      position: 'Administrador',
      departmentId: departments[1].id,
    },
  });

  console.log(`✅ Usuario administrador creado: ${admin.email}`);

  // Crear criterios de evaluación generales
  const criteriaData = [
    { name: 'Calidad del Trabajo', description: 'Precisión, minuciosidad y aceptabilidad del trabajo realizado', category: 'Desempeño', weight: 1.5 },
    { name: 'Productividad', description: 'Cantidad y eficiencia del trabajo producido en un período específico', category: 'Desempeño', weight: 1.5 },
    { name: 'Conocimiento del Puesto', description: 'Habilidades prácticas/técnicas e información usada en el trabajo', category: 'Competencias', weight: 1.0 },
    { name: 'Confiabilidad', description: 'Grado en que se puede contar con el empleado para cumplir sus tareas', category: 'Competencias', weight: 1.0 },
    { name: 'Asistencia y Puntualidad', description: 'Cumplimiento del horario y presencia constante', category: 'Disciplina', weight: 1.0 },
    { name: 'Trabajo en Equipo', description: 'Capacidad de colaborar efectivamente con compañeros', category: 'Habilidades Blandas', weight: 1.2 },
    { name: 'Comunicación', description: 'Capacidad de expresar ideas y escuchar efectivamente', category: 'Habilidades Blandas', weight: 1.0 },
    { name: 'Iniciativa', description: 'Disposición para actuar y asumir oportunidades proactivamente', category: 'Liderazgo', weight: 1.0 },
    { name: 'Resolución de Problemas', description: 'Capacidad de identificar y resolver problemas eficientemente', category: 'Liderazgo', weight: 1.2 },
    { name: 'Adaptabilidad', description: 'Capacidad de ajustarse a cambios en el entorno laboral', category: 'Habilidades Blandas', weight: 1.0 },
  ];

  for (const criteria of criteriaData) {
    await prisma.evaluationCriteria.create({
      data: criteria,
    });
  }

  console.log(`✅ ${criteriaData.length} criterios de evaluación creados`);

  // Crear periodo de evaluación activo
  const period = await prisma.evaluationPeriod.create({
    data: {
      name: 'Evaluación Primer Semestre 2026',
      description: 'Periodo de evaluación correspondiente al primer semestre del año 2026',
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-06-30'),
      active: true,
    },
  });

  console.log(`✅ Periodo de evaluación creado: ${period.name}`);
  console.log('🎉 Seed completado exitosamente');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error en seed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
