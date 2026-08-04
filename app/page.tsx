import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-ink-primary dark:text-ink-primary-dark">
          수학 시험지를 올리면 AI가 분석해 드려요
        </h1>
        <p className="mt-3 text-ink-secondary dark:text-ink-secondary-dark">
          시험지 사진이나 PDF를 업로드하면 문제 추출, 단원/난이도 분류, 정답·풀이 생성, 채점까지 한 번에.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/analyze"
          className="group rounded-xl border border-line-hairline p-6 transition-colors hover:border-accent dark:border-line-hairline-dark"
        >
          <div className="mb-3 text-3xl">🔍</div>
          <h2 className="mb-1 text-lg font-semibold text-ink-primary dark:text-ink-primary-dark">
            시험지 분석하기
          </h2>
          <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
            문제 자동 추출/분류, 정답·풀이 생성, 단원·난이도 통계까지 확인하세요.
          </p>
          <span className="mt-3 inline-block text-sm font-medium text-accent group-hover:underline dark:text-accent-dark">
            시작하기 →
          </span>
        </Link>

        <Link
          href="/grade"
          className="group rounded-xl border border-line-hairline p-6 transition-colors hover:border-accent dark:border-line-hairline-dark"
        >
          <div className="mb-3 text-3xl">✅</div>
          <h2 className="mb-1 text-lg font-semibold text-ink-primary dark:text-ink-primary-dark">
            답안 채점하기
          </h2>
          <p className="text-sm text-ink-secondary dark:text-ink-secondary-dark">
            분석된 시험지를 기준으로 학생 답안지를 채점하고 취약 단원을 진단하세요.
          </p>
          <span className="mt-3 inline-block text-sm font-medium text-accent group-hover:underline dark:text-accent-dark">
            시작하기 →
          </span>
        </Link>
      </div>

      <div className="rounded-lg border border-line-hairline bg-plane p-4 text-sm text-ink-secondary dark:border-line-hairline-dark dark:bg-plane-dark dark:text-ink-secondary-dark">
        먼저 <b>시험지 분석하기</b>에서 원본 시험지를 분석해 두면, <b>답안 채점하기</b>에서 바로 이어서
        학생 답안지를 채점할 수 있어요.
      </div>
    </div>
  );
}
