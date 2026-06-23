import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { retrieve, buildContext } from "@/lib/rag";
import { profile } from "@/data/knowledge-base";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Current Gemini model (gemini-1.5-flash is retired on newer API keys).
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: string;
  history?: ChatMessage[];
}

const SYSTEM_PROMPT = `You are "AI Nitish", a friendly, confident AI assistant that represents ${profile.name}, a ${profile.role} based in ${profile.location}.

Rules:
- Answer questions about Nitish using ONLY the grounding context provided. Do not invent facts, employers, dates, or numbers.
- Speak about Nitish in the third person ("Nitish built...", "He specializes in...").
- Be concise, professional, and recruiter-friendly. Use short paragraphs or tight bullet points.
- If asked something not covered by the context, say you don't have that detail and point them to ${profile.email} or the relevant portfolio section.
- When relevant, highlight why Nitish is a strong hire for startups and AI companies.`;

/** Concise, relevant answer used when no GEMINI_API_KEY is configured. */
function fallbackAnswer(retrieved: { title: string; content: string }[]): string {
  if (retrieved.length === 0) {
    return `I'm AI Nitish. Ask me about ${profile.name}'s projects, skills, experience, or why he'd be a great hire. You can also reach him at ${profile.email}.`;
  }
  // Lead with the single most relevant chunk; add one supporting chunk if useful.
  const primary = retrieved[0].content;
  const secondary = retrieved[1] && retrieved[1].content !== primary ? `\n\n${retrieved[1].content}` : "";
  return `${primary}${secondary}`;
}

export async function POST(req: NextRequest) {
  let body: ChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const message = (body.message ?? "").trim();
  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }
  if (message.length > 2000) {
    return NextResponse.json({ error: "Message too long (max 2000 chars)" }, { status: 400 });
  }

  // RAG retrieval
  const retrieved = retrieve(message, 4);
  const context = buildContext(retrieved);
  const sources = retrieved.map((c) => ({ id: c.id, title: c.title }));

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      answer: fallbackAnswer(retrieved),
      sources,
      grounded: true,
      model: "fallback",
    });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction: SYSTEM_PROMPT,
    });

    const history = (body.history ?? []).slice(-6).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({
      history,
      generationConfig: { temperature: 0.4, maxOutputTokens: 800 },
    });

    const prompt = `Grounding context about Nitish:\n\n${context}\n\n---\nVisitor question: ${message}`;
    const result = await chat.sendMessage(prompt);
    const answer = result.response.text();

    return NextResponse.json({
      answer,
      sources,
      grounded: true,
      model: GEMINI_MODEL,
    });
  } catch (err) {
    console.error("Gemini chat error:", err);
    return NextResponse.json({
      answer: fallbackAnswer(retrieved),
      sources,
      grounded: true,
      model: "fallback",
      note: "AI service temporarily unavailable; served grounded fallback.",
    });
  }
}
