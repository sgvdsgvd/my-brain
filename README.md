# 수학 시험지 분석기

수학 시험지 원본(사진/스캔 이미지 또는 PDF)을 업로드하면 Claude 비전 모델이 문제를
자동으로 추출·분류하고, 정답과 풀이를 생성하며, 학생 답안지를 채점해주는 웹 애플리케이션입니다.

## 기능

- **시험지 분석** (`/analyze`): 시험지 이미지/PDF를 업로드하면
  - 문제 자동 추출 및 단원/난이도/유형 분류
  - 문항별 정답과 풀이 생성
  - 단원별·난이도별·유형별 문항 통계 시각화
- **답안 채점** (`/grade`): 분석해둔 시험지를 기준으로 학생 답안지를 업로드하면
  - 문항별 채점 및 총점 계산
  - 오답 피드백
  - 취약 단원 진단(오답률 기준)

분석 결과는 브라우저 `localStorage`에 저장되어, 분석한 시험지를 이어서 채점에
사용할 수 있습니다(별도 데이터베이스 없음).

## 시작하기

```bash
npm install
cp .env.example .env.local   # ANTHROPIC_API_KEY 값을 채워주세요
npm run dev
```

`http://localhost:3000` 에서 확인할 수 있습니다.

## 환경 변수

| 변수 | 설명 |
|---|---|
| `ANTHROPIC_API_KEY` | Claude API 키 (필수) |
| `ANTHROPIC_MODEL` | 사용할 모델 ID (기본값: `claude-sonnet-5`) |

## 기술 스택

- Next.js (App Router) + TypeScript
- Tailwind CSS
- `@anthropic-ai/sdk` (Claude 비전 API로 이미지/PDF 분석)

## 제약 사항

- 파일 업로드는 이미지(JPG/PNG/WEBP/GIF)와 PDF, 최대 15MB까지 지원합니다.
- 별도 인증/DB가 없는 MVP로, 분석 이력은 브라우저 로컬 저장소에만 남습니다.
- 손글씨 인식 정확도는 원본 스캔/사진 품질에 따라 달라질 수 있습니다.
