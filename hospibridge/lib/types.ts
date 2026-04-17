export type UserRole = "student" | "employer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
  score: number;
  experienceLevel?: string;
  createdAt: Date;
}

export type TaskDifficulty = "easy" | "medium" | "hard";
export type TaskType = "scenario" | "quiz" | "simulation";

export interface Task {
  id: string;
  title: string;
  description: string;
  difficulty: TaskDifficulty;
  type: TaskType;
  createdAt: Date;
  employerId?: string;
}

export interface Submission {
  id: string;
  userId: string;
  taskId: string;
  response: string;
  aiScore?: number;
  feedback?: string;
  skillsExtracted?: string[];
  submittedAt: Date;
}

export interface AIEvaluation {
  score: number;
  feedback: string;
  skills: string[];
}
