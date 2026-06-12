export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: "free" | "premium" | "pro";
  createdAt: string;
}

export interface Resume {
  id: string;
  title: string;
  targetRole: string;
  atsScore: number;
  lastModified: string;
  template: string;
}

export interface ATSScore {
  overall: number;
  formatting: number;
  keywords: number;
  grammar: number;
  sections: number;
  readability: number;
  relevance: number;
  suggestions: string[];
  missingKeywords: string[];
  weakStatements: string[];
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: "applied" | "interview" | "shortlisted" | "offered" | "rejected";
  appliedDate: string;
  nextAction?: string;
  matchScore?: number;
}

export interface SkillGap {
  currentRole: string;
  targetRole: string;
  missingSkills: string[];
  missingCertifications: string[];
  missingTools: string[];
  learningRoadmap: RoadmapStep[];
}

export interface RoadmapStep {
  title: string;
  duration: string;
  skills: string[];
  resources: string[];
}

export interface InterviewQuestion {
  id: string;
  category: "technical" | "hr" | "behavioral" | "scenario";
  question: string;
  difficulty: "easy" | "medium" | "hard";
  topic: string;
  sampleAnswer?: string;
}

export interface DashboardMetrics {
  atsScore: number;
  resumeStrength: number;
  linkedinScore: number;
  naukriScore: number;
  recruiterVisibility: number;
  jobMatchScore: number;
  skillGapScore: number;
  applicationStats: {
    total: number;
    interviews: number;
    offers: number;
    rejected: number;
  };
}
