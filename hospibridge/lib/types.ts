export type UserRole = "student" | "employer";

export type HospitalitySpecialization =
  | "Front Office & Reception"
  | "Food & Beverage Service"
  | "Housekeeping & Accommodation"
  | "Event Planning & Coordination"
  | "Cruise Ship Operations"
  | "Restaurant & Fine Dining"
  | "Hotel Management"
  | "Travel & Tourism"
  | "Spa & Wellness"
  | "Kitchen & Culinary"
  | "Other";

export type EmployerType =
  | "Hotel & Resort"
  | "Cruise Line"
  | "Restaurant & Fine Dining"
  | "Event Venue"
  | "Travel Agency"
  | "Airline & Aviation"
  | "Spa & Wellness Centre"
  | "Casino & Entertainment"
  | "Other";

export interface WorkExperience {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  institution: string;
  qualification: string;
  field: string;
  startYear: string;
  endYear: string;
  current: boolean;
}

export interface VerifiedDocument {
  type: "transcript" | "completion_letter" | "certificate" | "other";
  fileName: string;
  fileUrl: string;
  uploadedAt: string;
  aiVerified: boolean;
  aiVerificationNote?: string;
  institution?: string;
  qualification?: string;
  graduationYear?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
  score: number;
  experienceLevel?: string;
  createdAt: Date;

  // LinkedIn-style profile fields
  headline?: string;           // e.g. "Hospitality Management Graduate | Front Office Specialist"
  bio?: string;                // About me
  location?: string;
  country?: string;
  phone?: string;
  profileComplete?: boolean;
  profilePhoto?: string;       // URL

  // Student-specific
  university?: string;
  qualification?: string;
  graduationYear?: string;
  specialization?: HospitalitySpecialization;
  workExperience?: WorkExperience[];
  education?: Education[];
  languages?: string[];
  availableFrom?: string;
  openToWork?: boolean;
  preferredRoles?: string[];

  // AI-vetted documents
  verifiedDocuments?: VerifiedDocument[];
  documentVerificationStatus?: "none" | "pending" | "verified" | "rejected";

  // Employer-specific
  companyName?: string;
  companyType?: EmployerType;
  companySize?: string;
  website?: string;
  hiringFor?: string[];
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
  improvementTip?: string;
  skillsExtracted?: string[];
  submittedAt: Date;
}

export interface AIEvaluation {
  score: number;
  feedback: string;
  improvementTip?: string;
  skills: string[];
}

export interface DocumentVetResult {
  verified: boolean;
  documentType: string;
  institution?: string;
  qualification?: string;
  graduationYear?: string;
  note: string;
  confidence: "high" | "medium" | "low";
}
