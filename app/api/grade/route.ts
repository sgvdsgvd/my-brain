import { NextRequest, NextResponse } from "next/server";
import {
  ANTHROPIC_MODEL,
  extractJson,
  fileToContentBlock,
  getAnthropicClient,
  mediaTypeFromFileName,
} from "@/lib/anthropic";
import { buildGradeUserText, GRADE_SYSTEM_PROMPT } from "@/lib/prompts";
import type { ExamAnalysis, GradeResult } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_FILE_BYTES = 15 * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const examJson = formData.get("exam");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "학생 답안지 파일이 필요합니다." }, { status: 400 });
    }
    if (typeof examJson !== "string") {
      return NextResponse.json({ error: "분석된 시험지 데이터가 필요합니다." }, { status: 400 });
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "파일 크기는 15MB 이하여야 합니다." }, { status: 400 });
    }

    const exam = JSON.parse(examJson) as ExamAnalysis;

    const mediaType = mediaTypeFromFileName(file.name, file.type);
    const buffer = Buffer.from(await file.arrayBuffer());
    const data = buffer.toString("base64");

    const contentBlock =
      mediaType === "application/pdf"
        ? fileToContentBlock({ type: "document", mediaType: "application/pdf", data })
        : fileToContentBlock({
            type: "image",
            mediaType: mediaType as "image/jpeg" | "image/png" | "image/webp" | "image/gif",
            data,
          });

    const answerKey = exam.problems.map((p) => ({
      number: p.number,
      topic: p.topic,
      points: p.points,
      answer: p.answer,
    }));

    const client = getAnthropicClient();
    const message = await client.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: 8192,
      system: GRADE_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: buildGradeUserText(exam.examInfo.title, JSON.stringify(answerKey)) },
            contentBlock,
          ],
        },
      ],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json({ error: "채점 결과를 받지 못했습니다." }, { status: 502 });
    }

    const parsed = extractJson<GradeResult>(textBlock.text);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("grade error", error);
    const message = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
