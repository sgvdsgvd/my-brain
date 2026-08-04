export type ProblemType = "객관식" | "주관식" | "서술형";
export type Difficulty = "하" | "중" | "상";

export interface Problem {
  number: string;
  questionText: string;
  topic: string;
  difficulty: Difficulty;
  type: ProblemType;
  points: number;
  answer: string;
  solution: string;
}

export interface CountEntry {
  label: string;
  count: number;
}

export interface ExamStats {
  topicDistribution: CountEntry[];
  difficultyDistribution: CountEntry[];
  typeDistribution: CountEntry[];
}

export interface ExamInfo {
  title: string;
  subject: string;
  grade: string;
  totalProblems: number;
  totalPoints: number;
}

export interface ExamAnalysis {
  id: string;
  createdAt: string;
  examInfo: ExamInfo;
  problems: Problem[];
  stats: ExamStats;
}

export interface GradeItem {
  number: string;
  topic: string;
  points: number;
  correctAnswer: string;
  studentAnswer: string;
  isCorrect: boolean;
  feedback: string;
}

export interface WeakTopic {
  topic: string;
  wrongCount: number;
  totalCount: number;
  wrongRate: number;
}

export interface GradeResult {
  totalScore: number;
  maxScore: number;
  results: GradeItem[];
  weakTopics: WeakTopic[];
  overallFeedback: string;
}
