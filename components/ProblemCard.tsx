"use client";

import { useState } from "react";
import type { Problem } from "@/lib/types";

const DIFFICULTY_STYLE: Record<Problem["difficulty"], string> = {
  하: "bg-[#cde2fb] text-[#0d366b] dark:bg-[#184f95] dark:text-white",
  중: "bg-[#6da7ec] text-white dark:bg-[#2a78d6] dark:text-white",
  상: "bg-[#184f95] text-white dark:bg-[#0d366b] dark:text-white",
};

export function ProblemCard({ problem }: { problem: Problem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-line-hairline p-4 dark:border-line-hairline-dark">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-ink-primary dark:text-ink-primary-dark">
          {problem.number}번
        </span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${DIFFICULTY_STYLE[problem.difficulty]}`}>
          난이도 {problem.difficulty}
        </span>
        <span className="rounded-full bg-line-hairline/50 px-2 py-0.5 text-xs text-ink-secondary dark:bg-line-hairline-dark/50 dark:text-ink-secondary-dark">
          {problem.type}
        </span>
        <span className="rounded-full bg-line-hairline/50 px-2 py-0.5 text-xs text-ink-secondary dark:bg-line-hairline-dark/50 dark:text-ink-secondary-dark">
          {problem.topic}
        </span>
        <span className="ml-auto text-xs text-ink-muted">{problem.points}점</span>
      </div>
      <p className="whitespace-pre-wrap text-sm text-ink-primary dark:text-ink-primary-dark">
        {problem.questionText}
      </p>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-3 text-xs font-medium text-accent hover:underline dark:text-accent-dark"
      >
        {open ? "정답/풀이 숨기기" : "정답/풀이 보기"}
      </button>
      {open && (
        <div className="mt-3 rounded-md bg-plane p-3 text-sm dark:bg-plane-dark">
          <p className="mb-1">
            <span className="font-semibold text-status-good">정답: </span>
            {problem.answer}
          </p>
          <p className="whitespace-pre-wrap text-ink-secondary dark:text-ink-secondary-dark">
            {problem.solution}
          </p>
        </div>
      )}
    </div>
  );
}
