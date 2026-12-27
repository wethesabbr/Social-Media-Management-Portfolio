import { personal } from "@/data/personal";
import { maxHistory, maxQuestionLength, type ChatMessage } from "@/lib/chat";
import { removeUnknownLinks, systemPrompt } from "@/lib/portfolio-knowledge";

export const maxDuration = 30;

/** Tried in order. Each model has its own free quota, so the second takes over when the first runs out. */
const models = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

/**
 * Google's terms allow only the paid tier for visitors in the EEA, Switzerland and the UK.
 * Remove this check if the Gemini project moves to paid billing.
 */
const paidTierOnly = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH GB AX GF GP MF MQ RE YT".split(" "),
);

/** Slows down a visitor who sends many questions. It is kept per server instance, so it is a brake, not a hard cap. */
const perMinute = 6;
const recent = new Map<string, number[]>();
function isTooFast(visitor: string) {
  const now = Date.now();
  if (recent.size > 1000) recent.clear();
  const times = (recent.get(visitor) ?? []).filter((time) => now - time < 60_000);
  const tooFast = times.length >= perMinute;
  if (!tooFast) times.push(now);
  recent.set(visitor, times);
  return tooFast;
}

const reply = (status: number, error: string) => Response.json({ error }, { status });

function parseMessages(body: unknown): ChatMessage[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages)) return null;
  const latest: ChatMessage[] = [];
  for (const message of messages.slice(-maxHistory)) {
    if (typeof message?.text !== "string" || (message.role !== "user" && message.role !== "model")) return null;
    const text = message.text.trim();
    if (!text || text.length > (message.role === "user" ? maxQuestionLength : 4000)) return null;
    latest.push({ role: message.role, text });
  }
  // Gemini expects the conversation to start and end with the visitor.
  while (latest[0]?.role === "model") latest.shift();
  return latest.at(-1)?.role === "user" ? latest : null;
}

interface GeminiResponse {
  candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
}

async function askGemini(model: string, key: string, messages: ChatMessage[]) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: messages.map(({ role, text }) => ({ role, parts: [{ text }] })),
      generationConfig: { maxOutputTokens: 1024 },
    }),
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`${response.status} ${(await response.text()).slice(0, 300)}`);
  const data = (await response.json()) as GeminiResponse;
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const text = parts.filter((part) => !part.thought).map((part) => part.text ?? "").join("").trim();
  if (!text) throw new Error("empty answer");
  return removeUnknownLinks(text);
}

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) return reply(503, "The chat isn’t set up yet.");

  // Only the site's own pages may use the chat, so other websites can't spend its quota.
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get("host")) {
    return reply(403, "This chat only works on the portfolio site.");
  }
  if (paidTierOnly.has(request.headers.get("x-vercel-ip-country") ?? "")) {
    return reply(403, `The chat isn’t available in your country yet. Please email ${personal.email} instead.`);
  }

  const messages = parseMessages(await request.json().catch(() => null));
  if (!messages) return reply(400, `Please ask a question of up to ${maxQuestionLength} characters.`);

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isTooFast(visitor)) return reply(429, "That’s a lot of questions at once. Please wait a minute and try again.");

  for (const model of models) {
    try {
      return Response.json({ text: await askGemini(model, key, messages) });
    } catch (error) {
      console.error(`Gemini (${model}) failed:`, error instanceof Error ? error.message : error);
    }
  }
  return reply(503, `The chat is taking a break. Please try again later, or email ${personal.email}.`);
}
