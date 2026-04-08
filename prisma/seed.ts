// ==========================================
// Database Seed Script
// SPM247 Evaluations - VPM Solutions
// ==========================================

import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create departments
  const departments = await Promise.all([
    prisma.department.upsert({
      where: { name: 'Technology' },
      update: {},
      create: { name: 'Technology', description: 'Technology and IT Department' },
    }),
    prisma.department.upsert({
      where: { name: 'Human Resources' },
      update: {},
      create: { name: 'Human Resources', description: 'Talent Management Department' },
    }),
    prisma.department.upsert({
      where: { name: 'Operations' },
      update: {},
      create: { name: 'Operations', description: 'Operations and Logistics Department' },
    }),
    prisma.department.upsert({
      where: { name: 'Sales' },
      update: {},
      create: { name: 'Sales', description: 'Sales and Marketing Department' },
    }),
    prisma.department.upsert({
      where: { name: 'Administration' },
      update: {},
      create: { name: 'Administration', description: 'General Administration Department' },
    }),
  ]);

  console.log(`✅ ${departments.length} departments created`);

  // Create administrator user
  const hashedPassword = await bcrypt.hash('Admin123!', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@vpmsolutions.com' },
    update: {},
    create: {
      email: 'admin@vpmsolutions.com',
      password: hashedPassword,
      name: 'System Administrator',
      role: Role.ADMIN,
      position: 'Administrator',
      departmentId: departments[1].id,
    },
  });

  console.log(`✅ Administrator user created: ${admin.email}`);

  // Create general evaluation criteria
  const criteriaData = [
    { name: 'Work Quality', description: 'Accuracy, thoroughness, and acceptability of work performed', category: 'Performance', weight: 1.5 },
    { name: 'Productivity', description: 'Quantity and efficiency of work produced in a specific period', category: 'Performance', weight: 1.5 },
    { name: 'Job Knowledge', description: 'Practical/technical skills and information used on the job', category: 'Competencies', weight: 1.0 },
    { name: 'Reliability', description: 'Degree to which the employee can be counted on to fulfill their tasks', category: 'Competencies', weight: 1.0 },
    { name: 'Attendance & Punctuality', description: 'Schedule compliance and consistent presence', category: 'Discipline', weight: 1.0 },
    { name: 'Teamwork', description: 'Ability to collaborate effectively with colleagues', category: 'Soft Skills', weight: 1.2 },
    { name: 'Communication', description: 'Ability to express ideas and listen effectively', category: 'Soft Skills', weight: 1.0 },
    { name: 'Initiative', description: 'Willingness to act and proactively pursue opportunities', category: 'Leadership', weight: 1.0 },
    { name: 'Problem Solving', description: 'Ability to identify and resolve problems efficiently', category: 'Leadership', weight: 1.2 },
    { name: 'Adaptability', description: 'Ability to adjust to changes in the work environment', category: 'Soft Skills', weight: 1.0 },
  ];

  for (const criteria of criteriaData) {
    await prisma.evaluationCriteria.create({
      data: criteria,
    });
  }

  console.log(`✅ ${criteriaData.length} evaluation criteria created`);

  // Create active evaluation period
  const period = await prisma.evaluationPeriod.create({
    data: {
      name: 'First Semester 2026 Evaluation',
      description: 'Evaluation period for the first semester of 2026',
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-06-30'),
      active: true,
    },
  });

  console.log(`✅ Evaluation period created: ${period.name}`);
  console.log('🎉 Seed completed successfully');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seed error:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
