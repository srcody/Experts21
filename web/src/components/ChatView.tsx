import { useEffect, useRef, useState } from "react";
import type { Agent, ChatMessage } from "../types";
import { postStream } from "../api";
import { AgentCard } from "./AgentCard";
import { Markdown } from "./Markdown";

interface Props {
  agent: Agent;
  messages: ChatMessage[];
  setMessages: (update: (prev: ChatMessage[]) => ChatMessage[]) => void;
}

export function ChatView({ agent, messages, setMessages }: Props) {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setBusy(true);
    // Only completed turns go to the API; failed assistant turns are dropped.
    const history = messages
      .filter((m) => !m.error && !m.pending && m.content.trim())
      .map((m) => ({ role: m.role, content: m.content }));
    // Keep strict user/assistant alternation if a previous answer failed.
    while (history.length && history[history.length - 1].role === "user") history.pop();
    const outgoing = [...history, { role: "user" as const, content: text }];

    setMessages((prev) => [...prev, { role: "user", content: text }, { role: "assistant", content: "", pending: true }]);
    const patchLast = (fn: (m: ChatMessage) => ChatMessage) =>
      setMessages((prev) => [...prev.slice(0, -1), fn(prev[prev.length - 1])]);

    try {
      const result = await postStream("/api/chat", { agentId: agent.id, messages: outgoing }, (chunk) =>
        patchLast((m) => ({ ...m, content: m.content + chunk })),
      );
      patchLast((m) => ({ ...m, pending: false, model: result.model }));
    } catch (err) {
      patchLast((m) => ({ ...m, pending: false, error: (err as Error).message }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="main">
      <AgentCard agent={agent} />
      <div className="messages">
        {messages.length === 0 && (
          <div className="welcome">
            <p>
              Ask <strong>{agent.firstName}</strong> anything in their area. {agent.firstName} has already read their
              knowledge folder, skills and research files.
            </p>
            <p className="muted">{agent.description}</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`msg msg-${m.role}`}>
            <div className="msg-who">{m.role === "user" ? "You" : agent.firstName}</div>
            {m.role === "assistant" ? (
              <>
                {m.content ? <Markdown text={m.content} /> : m.pending ? <div className="typing">{agent.firstName} is thinking…</div> : null}
                {m.error && <div className="error">⚠ {m.error}</div>}
                {m.model && <div className="msg-meta">{m.model}</div>}
              </>
            ) : (
              <div className="user-text">{m.content}</div>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder={`Message ${agent.firstName}…  (Enter to send, Shift+Enter for a new line)`}
          rows={3}
          disabled={busy}
        />
        <div className="composer-actions">
          <button
            type="button"
            className="link-button"
            onClick={() => setMessages(() => [])}
            disabled={busy || messages.length === 0}
          >
            Clear chat
          </button>
          <button type="submit" className="primary" disabled={busy || !input.trim()}>
            {busy ? "Answering…" : "Send"}
          </button>
        </div>
      </form>
    </section>
  );
}
