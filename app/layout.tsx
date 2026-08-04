import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "수학 시험지 분석기",
  description: "수학 시험지를 업로드하면 문제를 분석하고 채점까지 도와주는 도구",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="border-b border-line-hairline dark:border-line-hairline-dark">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-semibold text-ink-primary dark:text-ink-primary-dark">
              📐 수학 시험지 분석기
            </Link>
            <nav className="flex gap-4 text-sm text-ink-secondary dark:text-ink-secondary-dark">
              <Link href="/analyze" className="hover:text-accent">
                시험지 분석
              </Link>
              <Link href="/grade" className="hover:text-accent">
                답안 채점
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto min-h-[calc(100vh-64px)] max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
