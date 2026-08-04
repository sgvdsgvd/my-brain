import type { GradeResult } from "@/lib/types";
import { BarChart } from "@/components/BarChart";

export function GradeResultView({ result }: { result: GradeResult }) {
  const pct = result.maxScore > 0 ? Math.round((result.totalScore / result.maxScore) * 100) : 0;
  const weakTopicData = result.weakTopics.map((w) => ({
    label: w.topic,
    count: Math.round(w.wrongRate * 100),
  }));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2 rounded-lg border border-line-hairline bg-surface p-8 text-center dark:border-line-hairline-dark dark:bg-surface-dark">
        <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">채점 결과</p>
        <p className="text-5xl font-semibold tabular-nums text-ink-primary dark:text-ink-primary-dark">
          {result.totalScore}
          <span className="text-2xl text-ink-muted"> / {result.maxScore}점</span>
        </p>
        <p className="text-sm font-medium text-accent dark:text-accent-dark">{pct}점 (백분위 환산)</p>
      </div>

      {weakTopicData.length > 0 && (
        <BarChart title="취약 단원 (오답률 %)" data={weakTopicData} />
      )}

      <div className="overflow-x-auto rounded-lg border border-line-hairline dark:border-line-hairline-dark">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-plane dark:bg-plane-dark">
            <tr>
              <th className="px-3 py-2 font-medium text-ink-secondary dark:text-ink-secondary-dark">번호</th>
              <th className="px-3 py-2 font-medium text-ink-secondary dark:text-ink-secondary-dark">단원</th>
              <th className="px-3 py-2 font-medium text-ink-secondary dark:text-ink-secondary-dark">학생 답</th>
              <th className="px-3 py-2 font-medium text-ink-secondary dark:text-ink-secondary-dark">정답</th>
              <th className="px-3 py-2 font-medium text-ink-secondary dark:text-ink-secondary-dark">결과</th>
              <th className="px-3 py-2 font-medium text-ink-secondary dark:text-ink-secondary-dark">피드백</th>
            </tr>
          </thead>
          <tbody>
            {result.results.map((item) => (
              <tr key={item.number} className="border-t border-line-hairline dark:border-line-hairline-dark">
                <td className="px-3 py-2 tabular-nums">{item.number}</td>
                <td className="px-3 py-2">{item.topic}</td>
                <td className="px-3 py-2">{item.studentAnswer}</td>
                <td className="px-3 py-2">{item.correctAnswer}</td>
                <td className="px-3 py-2">
                  {item.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-status-good">
                      ✓ 정답
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-status-critical">
                      ✗ 오답
                    </span>
                  )}
                </td>
                <td className="px-3 py-2 text-ink-secondary dark:text-ink-secondary-dark">{item.feedback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-lg border border-line-hairline p-4 text-sm dark:border-line-hairline-dark">
        <p className="mb-1 font-semibold text-ink-primary dark:text-ink-primary-dark">종합 피드백</p>
        <p className="text-ink-secondary dark:text-ink-secondary-dark">{result.overallFeedback}</p>
      </div>
    </div>
  );
}
