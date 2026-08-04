import { NextRequest, NextResponse } from "next/server";
import {
  ANTHROPIC_MODEL,
  extractJson,
  fileToContentBlock,
  getAnthropicClient,
  mediaTypeFromFileName,
} from "@/lib/anthropic";
import { ANALYZE_SYSTEM_PROMPT } from "@/lib/prompts";
import type { ExamAnalysis } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

const MAX_FILE_BYTES = 15 * 1024 * 1024;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "시험지 파일이 필요합니다." }, { status: 400 });
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json({ error: "파일 크기는 15MB 이하여야 합니다." }, { status: 400 });
    }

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

    const client = getAnthropicClient();
    const message = await client.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: 8192,
      system: ANALYZE_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: [
            contentBlock,
            { type: "text", text: "첨부된 수학 시험지를 분석하고 지정된 JSON 스키마로만 응답하세요." },
          ],
        },
      ],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json({ error: "분석 결과를 받지 못했습니다." }, { status: 502 });
    }

    const parsed = extractJson<Omit<ExamAnalysis, "id" | "createdAt">>(textBlock.text);

    const result: ExamAnalysis = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...parsed,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("analyze error", error);
    const message = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
