import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { IMPROVE_SYSTEM_PROMPT } from "@/lib/systemPrompt";

export const runtime = "nodejs";

const windowMs = 60_000;
const maxReq = 20;
const buckets = new Map<string, number[]>();

function getIp(req: Request) {
  const h = req.headers.get("x-forwarded-for") || "";
  const ip = h.split(",")[0].trim();
  return ip || "unknown";
}

function limited(req: Request) {
  const ip = getIp(req);
  const now = Date.now();
  const arr = buckets.get(ip) || [];
  const nextArr = arr.filter((t) => now - t < windowMs);
  nextArr.push(now);
  buckets.set(ip, nextArr);
  return nextArr.length > maxReq;
}

const apiKey = process.env.GROQ_API_KEY;
const groq = apiKey ? new Groq({ apiKey }) : null;
const defaultModel = process.env.GROQ_MODEL || "groq/compound";

async function getGroqChatCompletion(content: string, model: string) {
  console.log("ImproveAPI getGroqChatCompletion start", { model, length: content.length });
  const systemContent = IMPROVE_SYSTEM_PROMPT
    .replace(/\$\{idea\}/g, content)
    .replace(/\{\{USER_IDEA\}\}/g, content);
  const chat = await groq!.chat.completions.create({
    model,
    temperature: 0.3,
    max_tokens: 2048,
    messages: [
      {
        role: "system",
        content: systemContent,
      },
      { role: "user", content },
    ],
  });
  const msg = chat.choices?.[0]?.message?.content ?? "";
  console.log("ImproveAPI getGroqChatCompletion done", { received: msg.length });
  return msg;
}

export async function POST(request: Request) {
  try {
    if (limited(request)) {
      console.warn("ImproveAPI rate_limited", { ip: getIp(request) });
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
    const data = await request.json().catch(() => ({}));
    const idea = typeof data?.idea === "string" ? data.idea.trim() : "";
    if (!idea || idea.length < 20) {
      console.warn("ImproveAPI invalid_input", { length: idea.length });
      return NextResponse.json({ error: "Input is too short or invalid" }, { status: 400 });
    }
    if (!groq) {
      console.error("ImproveAPI missing_api_key");
      return NextResponse.json({ error: "GROQ_API_KEY is not configured" }, { status: 500 });
    }
    const model = defaultModel;
    console.log("ImproveAPI request_start", { ip: getIp(request), model, length: idea.length });
    const content = await getGroqChatCompletion(idea, model);
    if (!content) {
      console.error("ImproveAPI empty_response");
      return NextResponse.json({ error: "Unexpected Groq response" }, { status: 502 });
    }
    console.log("ImproveAPI request_success");
    return NextResponse.json({ improvedPrompt: String(content).trim() }, { status: 200 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    console.error("ImproveAPI error", { message });
    return NextResponse.json({ error: "Processing error", details: message }, { status: 500 });
  }
}
