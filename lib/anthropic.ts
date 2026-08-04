import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | null = null;

export function getAnthropicClient(): Anthropic {
  if (!client) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error(
        "ANTHROPIC_API_KEY가 설정되어 있지 않습니다. .env.local 파일에 API 키를 추가하세요."
      );
    }
    client = new Anthropic({ apiKey });
  }
  return client;
}

export const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

export type FilePart =
  | { type: "image"; mediaType: "image/jpeg" | "image/png" | "image/webp" | "image/gif"; data: string }
  | { type: "document"; mediaType: "application/pdf"; data: string };

export function fileToContentBlock(file: FilePart): Anthropic.Messages.ContentBlockParam {
  if (file.type === "image") {
    return {
      type: "image",
      source: { type: "base64", media_type: file.mediaType, data: file.data },
    };
  }
  return {
    type: "document",
    source: { type: "base64", media_type: file.mediaType, data: file.data },
  };
}

/**
 * Claude replies with prose around the JSON despite instructions; this pulls out
 * the first well-formed {...} or [...] block instead of relying on strict formatting.
 */
export function extractJson<T>(text: string): T {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : text;
  const start = candidate.search(/[[{]/);
  if (start === -1) {
    throw new Error("응답에서 JSON을 찾을 수 없습니다.");
  }
  const openChar = candidate[start];
  const closeChar = openChar === "{" ? "}" : "]";
  let depth = 0;
  let end = -1;
  for (let i = start; i < candidate.length; i++) {
    if (candidate[i] === openChar) depth++;
    else if (candidate[i] === closeChar) {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (end === -1) {
    throw new Error("JSON 블록이 올바르게 닫히지 않았습니다.");
  }
  return JSON.parse(candidate.slice(start, end + 1)) as T;
}

export function mediaTypeFromFileName(name: string, fallback: string): string {
  const ext = name.toLowerCase().split(".").pop();
  switch (ext) {
    case "pdf":
      return "application/pdf";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "gif":
      return "image/gif";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    default:
      return fallback;
  }
}
