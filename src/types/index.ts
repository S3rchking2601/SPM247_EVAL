export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  position?: string;
  department?: string;
  departmentId?: string;
  active: boolean;
  createdAt: string;
  department_rel?: Department;
}

export interface Department {
  id: string;
  name: string;
  description?: string;
  _count?: {
    users: number;
  };
}

export interface EvaluationPeriod {
  id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate: string;
  active: boolean;
}

export interface EvaluationCriteria {
  id: string;
  name: string;
  description?: string;
  category: string;
  weight: number;
  maxScore: number;
  active: boolean;
}

export interface Evaluation {
  id: string;
  status: string;
  type: string;
  overallScore?: number;
  comments?: string;
  createdAt: string;
  completedAt?: string;
  evaluator: User;
  evaluated: User;
  period: EvaluationPeriod;
  scores: EvaluationScore[];
}

export interface EvaluationScore {
  id: string;
  score: number;
  comment?: string;
  criteria: EvaluationCriteria;
}

export interface DashboardStats {
  totalEmployees: number;
  totalEvaluations: number;
  completedEvaluations: number;
  pendingEvaluations: number;
  averageScore: number;
  activePeriod?: EvaluationPeriod;
}
