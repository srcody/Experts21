// Browser-side API client. Calls only our own Netlify Functions (/api/...);
// the Anthropic API key lives on the server.
export type StreamEvent =
  | { type: "text"; text: string }
  | { type: "status"; text: string }
  | { type: "done"; model: string; stopReason: string | null; truncated?: boolean }
  | { type: "error"; message: string };

const ACCESS_KEY = "experts21.accessCode";
export const getAccessCode = () => localStorage.getItem(ACCESS_KEY) ?? "";
export const setAccessCode = (code: string) => localStorage.setItem(ACCESS_KEY, code);

function headers(): HeadersInit {
  const h: Record<string, string> = { "content-type": "application/json" };
  const code = getAccessCode();
  if (code) h["x-access-code"] = code;
  return h;
}

async function errorFrom(res: Response): Promise<Error> {
  let message = `Request failed (${res.status}).`;
  try {
    const body = await res.json();
    if (body?.error) message = body.error;
  } catch {
    if (res.status === 404) message = "API not found. Run the app with `netlify dev` locally, or deploy it to Netlify.";
  }
  const err = new Error(message);
  (err as Error & { status?: number }).status = res.status;
  return err;
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body) });
  if (!res.ok) throw await errorFrom(res);
  return (await res.json()) as T;
}

/** POSTs and reads a newline-delimited JSON stream, calling onText for each text chunk. */
export async function postStream(
  url: string,
  body: unknown,
  onText: (chunk: string) => void,
): Promise<{ model?: string; truncated?: boolean }> {
  const res = await fetch(url, { method: "POST", headers: headers(), body: JSON.stringify(body) });
  if (!res.ok || !res.body) throw await errorFrom(res);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let result: { model?: string; truncated?: boolean } = {};
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      const event = JSON.parse(line) as StreamEvent;
      if (event.type === "text") onText(event.text);
      else if (event.type === "error") throw new Error(event.message);
      else if (event.type === "done") result = { model: event.model, truncated: event.truncated };
    }
  }
  return result;
}
