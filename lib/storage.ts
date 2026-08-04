import type { ExamAnalysis } from "@/lib/types";

const STORAGE_KEY = "math-exam-analyses";
const MAX_STORED = 10;

export function saveExamAnalysis(exam: ExamAnalysis): void {
  if (typeof window === "undefined") return;
  const existing = listExamAnalyses();
  const next = [exam, ...existing.filter((e) => e.id !== exam.id)].slice(0, MAX_STORED);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function listExamAnalyses(): ExamAnalysis[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ExamAnalysis[]) : [];
  } catch {
    return [];
  }
}

export function getExamAnalysis(id: string): ExamAnalysis | undefined {
  return listExamAnalyses().find((e) => e.id === id);
}
