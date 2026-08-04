"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FileDropzone } from "@/components/FileDropzone";
import { BarChart, difficultyColor } from "@/components/BarChart";
import { ProblemCard } from "@/components/ProblemCard";
import { saveExamAnalysis } from "@/lib/storage";
import type { ExamAnalysis } from "@/lib/types";

export default function AnalyzePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExamAnalysis | null>(null);

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "분석에 실패했습니다.");
      setResult(data as ExamAnalysis);
      saveExamAnalysis(data as ExamAnalysis);
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-primary dark:text-ink-primary-dark">시험지 분석</h1>
        <p className="mt-1 text-sm text-ink-secondary dark:text-ink-secondary-dark">
          시험지 원본(사진/스캔 이미지 또는 PDF)을 업로드하면 문제를 추출하고 단원·난이도별로 분류해요.
        </p>
      </div>

      <FileDropzone
        file={file}
        onFileSelected={setFile}
        label="시험지 파일"
        helperText="JPG, PNG, PDF 지원 · 최대 15MB"
      />

      <button
        type="button"
        disabled={!file || loading}
        onClick={handleAnalyze}
        className="self-start rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-40 dark:bg-accent-dark"
      >
        {loading ? "분석 중..." : "분석 시작"}
      </button>

      {error && (
        <div className="rounded-md border border-status-critical/40 bg-status-critical/10 p-3 text-sm text-status-critical">
          {error}
        </div>
      )}

      {result && (
        <div className="flex flex-col gap-6">
          <div className="rounded-lg border border-line-hairline p-4 dark:border-line-hairline-dark">
            <h2 className="text-lg font-semibold text-ink-primary dark:text-ink-primary-dark">
              {result.examInfo.title}
            </h2>
            <div className="mt-2 flex flex-wrap gap-4 text-sm text-ink-secondary dark:text-ink-secondary-dark">
              <span>과목: {result.examInfo.subject}</span>
              <span>학년: {result.examInfo.grade}</span>
              <span>문항 수: {result.examInfo.totalProblems}</span>
              <span>총점: {result.examInfo.totalPoints}점</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <BarChart title="단원별 문항 수" data={result.stats.topicDistribution} />
            <BarChart
              title="난이도별 문항 수"
              data={result.stats.difficultyDistribution}
              colorForIndex={(i) => difficultyColor(i)}
            />
          </div>
          <BarChart title="문제 유형별 문항 수" data={result.stats.typeDistribution} />

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-ink-primary dark:text-ink-primary-dark">
              문제 목록 ({result.problems.length})
            </h3>
            <button
              type="button"
              onClick={() => router.push(`/grade?examId=${result.id}`)}
              className="rounded-md border border-accent px-4 py-2 text-sm font-medium text-accent hover:bg-accent/5 dark:border-accent-dark dark:text-accent-dark"
            >
              이 시험지로 채점하기 →
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {result.problems.map((p) => (
              <ProblemCard key={p.number} problem={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
