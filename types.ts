export enum ProblemType {
  READING = 'READING', // Dojo
  BUGFIX = 'BUGFIX',   // Mafia
}

export enum Language {
  TYPESCRIPT = 'TypeScript',
  PYTHON = 'Python',
  KOTLIN = 'Kotlin',
  SWIFT = 'Swift',
  CSHARP = 'C#',
}

export enum Difficulty {
  JUNIOR = 'Junior',
  MIDDLE = 'Middle',
  SENIOR = 'Senior',
}

export interface Problem {
  id: string;
  type: ProblemType;
  language: Language;
  difficulty: Difficulty;
  title: string;
  description: string;
  codeSnippet: string;
  // For Reading mode
  options?: string[]; 
  correctOptionIndex?: number;
  // For Bugfix mode
  expectedOutput?: string;
  hint?: string;
  explanation: string;
}

export interface UserProgress {
  totalAnswered: number;
  correctCount: number;
  streakDays: number;
  rank: string; // e.g., "Code Ninja"
  xp: number;
  recentActivity: { day: string; solved: number }[];
}

export interface TestResult {
  success: boolean;
  message: string;
  output?: string;
}