// Shared server-side helpers for the Netlify Functions.
// The Anthropic API key is read from process.env.ANTHROPIC_API_KEY on the server
// and is never sent to the browser.
import Anthropic from "@anthropic-ai/sdk";
import data from "../generated/prompts.json";

export type Tier = "opus" | "sonnet" | "haiku";
export type Effort = "low" | "medium" | "high";

interface GeneratedData {
  prompts: Record<string, string>;
  models: Record<string, string>;
  orchestration: {
    roster: { id: string; firstName: string; title: string; model: string; description: string }[];
    routingSkill: string;
    memoSkill: string;
    docsReadme: string;
    baseline: string;
  };
}
export const generated = data as GeneratedData;

/** Model IDs per "brain" tier. Override with MODEL_OPUS / MODEL_SONNET / MODEL_HAIKU if needed. */
export function modelFor(tier: string): string {
  switch (tier) {
    case "haiku":
      return process.env.MODEL_HAIKU || "claude-haiku-5-5";
    case "sonnet":
      return process.env.MODEL_SONNET || "claude-sonnet-5-5";
    default:
      return process.env.MODEL_OPUS || "claude-opus-5-5";
  }
}

export function effortFor(tier: string): Effort {
  // Keeps answers well inside Netlify's 60-second function limit.
  return tier === "haiku" ? "low" : "medium";
}

// Models that support the server-side refusal fallback ("fallbacks: default").
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-sonnet-5-5"]);
export function fallbackParams(model: string) {
  return FALLBACK_MODELS.has(model)
    ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }
    : {};
}

export function getClient(): Anthropic {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new HttpError(500, "ANTHROPIC_API_KEY is not set. Add it in Netlify: Site configuration > Environment variables.");
  }
  return new Anthropic({ maxRetries: 1, timeout: 58_000 });
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export function jsonError(status: number, message: string): Response {
  return Response.json({ error: message }, { status });
}

/** Optional shared passcode: set ACCESS_CODE in Netlify to stop strangers spending your API credits. */
export function checkAccess(req: Request): void {
  const code = process.env.ACCESS_CODE;
  if (code && req.headers.get("x-access-code") !== code) {
    throw new HttpError(401, "Access code required or incorrect.");
  }
}

export async function readJson(req: Request): Promise<unknown> {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  const text = await req.text();
  if (text.length > 400_000) throw new HttpError(413, "Request too large.");
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpError(400, "Body must be JSON.");
  }
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

/** Validates a chat history from the browser: alternating turns, starting and ending with the user. */
export function validateMessages(value: unknown): ChatTurn[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 60) {
    throw new HttpError(400, "messages must be a non-empty array (max 60 turns).");
  }
  const turns = value.map((m, i) => {
    const role = (m as ChatTurn)?.role;
    const content = (m as ChatTurn)?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string" || !content.trim()) {
      throw new HttpError(400, `messages[${i}] must have role user|assistant and non-empty string content.`);
    }
    if (content.length > 60_000) throw new HttpError(400, `messages[${i}] is too long.`);
    if (i > 0 && role === (value[i - 1] as ChatTurn).role) {
      throw new HttpError(400, "messages must alternate between user and assistant.");
    }
    return { role, content };
  });
  if (turns[0].role !== "user" || turns[turns.length - 1].role !== "user") {
    throw new HttpError(400, "messages must start and end with a user turn.");
  }
  return turns;
}

export function agentPrompt(agentId: unknown): { id: string; prompt: string; tier: string } {
  if (typeof agentId !== "string" || !generated.prompts[agentId]) {
    throw new HttpError(404, "Unknown agent.");
  }
  return { id: agentId, prompt: generated.prompts[agentId], tier: generated.models[agentId] ?? "opus" };
}

/** Maps SDK errors to a short, user-facing message without leaking internals. */
export function describeError(err: unknown): { status: number; message: string } {
  if (err instanceof HttpError) return { status: err.status, message: err.message };
  if (err instanceof Anthropic.AuthenticationError) return { status: 500, message: "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY in Netlify." };
  if (err instanceof Anthropic.RateLimitError) return { status: 429, message: "Rate limited by the Claude API. Wait a moment and try again." };
  if (err instanceof Anthropic.BadRequestError) return { status: 400, message: `Claude API rejected the request: ${err.message}` };
  if (err instanceof Anthropic.APIError) return { status: 502, message: `Claude API error${err.status ? ` ${err.status}` : ""}. Try again.` };
  if (err instanceof Error && err.name === "AbortError") return { status: 504, message: "Timed out." };
  return { status: 500, message: "Unexpected server error." };
}

const encoder = new TextEncoder();
export type StreamEvent =
  | { type: "text"; text: string }
  | { type: "status"; text: string }
  | { type: "done"; model: string; stopReason: string | null; usage?: unknown; truncated?: boolean }
  | { type: "error"; message: string };

/**
 * Streams a Claude response to the browser as newline-delimited JSON events.
 * Netlify stops synchronous functions after 60 s, so the stream is cut cleanly
 * at about 55 s with a note, rather than failing silently.
 */
export function streamClaude(params: {
  model: string;
  effort: Effort;
  system: string;
  messages: ChatTurn[];
  maxTokens?: number;
}): Response {
  // Fails fast (as a normal JSON error) if the API key is missing.
  const client = getClient();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (e: StreamEvent) => controller.enqueue(encoder.encode(JSON.stringify(e) + "\n"));
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 55_000);
      let truncated = false;
      try {
        const stream = client.beta.messages.stream(
          {
            model: params.model,
            max_tokens: params.maxTokens ?? 8000,
            output_config: { effort: params.effort },
            // Large, stable system prompt: cache it so follow-up questions are cheaper.
            system: [{ type: "text", text: params.system, cache_control: { type: "ephemeral" } }],
            messages: params.messages,
            ...fallbackParams(params.model),
          },
          { signal: abort.signal },
        );
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ type: "text", text: event.delta.text });
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          send({ type: "text", text: "\n\n_The model declined to answer this request._" });
        } else if (final.stop_reason === "max_tokens") {
          truncated = true;
          send({ type: "text", text: "\n\n_[Answer cut off at the length limit. Ask me to continue.]_" });
        }
        send({ type: "done", model: final.model, stopReason: final.stop_reason, usage: final.usage, truncated });
      } catch (err) {
        if (abort.signal.aborted) {
          send({ type: "text", text: "\n\n_[Cut off at the hosting time limit (~55 s). Ask me to continue, or ask a narrower question.]_" });
          send({ type: "done", model: params.model, stopReason: "timeout", truncated: true });
        } else {
          console.error(err);
          send({ type: "error", message: describeError(err).message });
        }
      } finally {
        clearTimeout(timer);
        controller.close();
      }
    },
  });
  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" },
  });
}
