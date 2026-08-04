"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FileDropzone } from "@/components/FileDropzone";
import { GradeResultView } from "@/components/GradeResultView";
import { getExamAnalysis, listExamAnalyses } from "@/lib/storage";
import type { ExamAnalysis, GradeResult } from "@/lib/types";

function GradePageInner() {
  const searchParams = useSearchParams();
  const examIdParam = searchParams.get("examId");

  const [exams, setExams] = useState<ExamAnalysis[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GradeResult | null>(null);

  useEffect(() => {
    const stored = listExamAnalyses();
    setExams(stored);
    if (examIdParam && getExamAnalysis(examIdParam)) {
      setSelectedExamId(examIdParam);
    } else if (stored.length > 0) {
      setSelectedExamId(stored[0].id);
    }
  }, [examIdParam]);

  const selectedExam = exams.find((e) => e.id === selectedExamId);

  async function handleGrade() {
    if (!file || !selectedExam) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("exam", JSON.stringify(selectedExam));
      const res = await fetch("/api/grade", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "채점에 실패했습니다.");
      setResult(data as GradeResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-primary dark:text-ink-primary-dark">답안 채점</h1>
        <p className="mt-1 text-sm text-ink-secondary dark:text-ink-secondary-dark">
          분석된 시험지를 선택하고 학생 답안지를 업로드하면 자동으로 채점하고 취약 단원을 분석해요.
        </p>
      </div>

      {exams.length === 0 ? (
        <div className="rounded-lg border border-line-hairline bg-plane p-6 text-center text-sm text-ink-secondary dark:border-line-hairline-dark dark:bg-plane-dark dark:text-ink-secondary-dark">
          아직 분석된 시험지가 없습니다. 먼저{" "}
          <a href="/analyze" className="font-medium text-accent underline dark:text-accent-dark">
            시험지 분석
          </a>{" "}
          페이지에서 시험지를 분석해 주세요.
        </div>
      ) : (
        <>
          <div>
            <label className="mb-2 block text-sm font-medium text-ink-primary dark:text-ink-primary-dark">
              기준 시험지 선택
            </label>
            <select
              value={selectedExamId}
              onChange={(e) => setSelectedExamId(e.target.value)}
              className="w-full rounded-md border border-line-hairline bg-surface px-3 py-2 text-sm dark:border-line-hairline-dark dark:bg-surface-dark dark:text-ink-primary-dark"
            >
              {exams.map((exam) => (
                <option key={exam.id} value={exam.id}>
                  {exam.examInfo.title} ({new Date(exam.createdAt).toLocaleString("ko-KR")})
                </option>
              ))}
            </select>
          </div>

          <FileDropzone
            file={file}
            onFileSelected={setFile}
            label="학생 답안지 파일"
            helperText="JPG, PNG, PDF 지원 · 최대 15MB"
          />

          <button
            type="button"
            disabled={!file || !selectedExam || loading}
            onClick={handleGrade}
            className="self-start rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-40 dark:bg-accent-dark"
          >
            {loading ? "채점 중..." : "채점 시작"}
          </button>

          {error && (
            <div className="rounded-md border border-status-critical/40 bg-status-critical/10 p-3 text-sm text-status-critical">
              {error}
            </div>
          )}

          {result && <GradeResultView result={result} />}
        </>
      )}
    </div>
  );
}

export default function GradePage() {
  return (
    <Suspense fallback={null}>
      <GradePageInner />
    </Suspense>
  );
}
