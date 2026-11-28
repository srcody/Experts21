import { useRef, useState } from "react";
import type { ExpertRun, StepStatus, TeamRun } from "../types";
import { postJson, postStream } from "../api";
import { agentById } from "../data";
import { Markdown } from "./Markdown";
import { ModelBadge } from "./ModelBadge";

interface Plan {
  restated_question: string;
  assumptions: string[];
  experts: { agent_id: string; why: string; brief: string }[];
  include_red_team: boolean;
}

interface Props {
  runs: TeamRun[];
  setRuns: (update: (prev: TeamRun[]) => TeamRun[]) => void;
}

const EXAMPLES = [
  "Compare Brickell, Wynwood and Little River for our first cafe: affordable rent, competition, flood and permit concerns. Recommend one.",
  "We have $150k of our own money. Is a 1,200 sf specialty cafe viable, how much do we need in total, and how should we fund the rest?",
  "Design our concept: specialty cafe plus a ventanita for specialty cortaditos. Positioning, a costed menu at ~30% COGS, and the launch plan.",
];

const STATUS_ICON: Record<StepStatus, string> = { waiting: "○", running: "◐", done: "●", error: "✕" };

export function TeamView({ runs, setRuns }: Props) {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);


  async function ask(question: string) {
    if (!question.trim() || busy) return;
    setBusy(true);
    setInput("");
    const id = `${Date.now()}`;
    const update = (fn: (r: TeamRun) => TeamRun) => setRuns((prev) => prev.map((r) => (r.id === id ? fn(r) : r)));
    const updateExpert = (agentId: string, fn: (e: ExpertRun) => ExpertRun) =>
      update((r) => ({ ...r, experts: r.experts.map((e) => (e.agentId === agentId ? fn(e) : e)) }));

    setRuns((prev) => [
      {
        id,
        question,
        createdAt: new Date().toISOString(),
        stage: "planning",
        assumptions: [],
        experts: [],
        synthesis: { status: "waiting", text: "" },
      },
      ...prev,
    ]);
    topRef.current?.scrollIntoView({ behavior: "smooth" });

    try {
      // 1. Elena plans: frames the question and picks the experts.
      const plan = await postJson<Plan>("/api/team/plan", { question });
      const experts: ExpertRun[] = plan.experts.map((e) => ({
        agentId: e.agent_id,
        name: agentById[e.agent_id]?.firstName ?? e.agent_id,
        why: e.why,
        brief: e.brief,
        status: "running",
        text: "",
      }));
      update((r) => ({
        ...r,
        stage: "experts",
        restated: plan.restated_question,
        assumptions: plan.assumptions,
        experts,
        redTeam: plan.include_red_team ? { status: "waiting", text: "" } : undefined,
      }));

      // 2. Experts answer in parallel, each in its own short function call.
      const results = await Promise.all(
        experts.map(async (e) => {
          const content = `${e.brief}\n\n(Original question from the consultant: "${question}")\n\nYou are one of several experts consulted on this; Elena, the orchestrator, will combine the answers. Be concise: about 250-400 words, in your response format.`;
          let text = "";
          try {
            await postStream("/api/chat", { agentId: e.agentId, messages: [{ role: "user", content }] }, (chunk) => {
              text += chunk;
              updateExpert(e.agentId, (x) => ({ ...x, text: x.text + chunk }));
            });
            updateExpert(e.agentId, (x) => ({ ...x, status: "done" }));
            return { agentId: e.agentId, name: e.name, text };
          } catch (err) {
            updateExpert(e.agentId, (x) => ({ ...x, status: "error", error: (err as Error).message }));
            return null;
          }
        }),
      );
      const contributions = results.filter((x): x is { agentId: string; name: string; text: string } => !!x && !!x.text);
      if (contributions.length === 0) throw new Error("None of the experts could answer. See the errors above.");

      // 3. Optional red-team review of the experts' answers (major decisions only).
      let redTeam = "";
      if (plan.include_red_team) {
        update((r) => ({ ...r, stage: "red-team", redTeam: { status: "running", text: "" } }));
        const review = `The consultant asked: "${question}"\n\nThese are the experts' answers. Challenge them using your red-team procedure: weakest assumptions, stress tests, a verdict (proceed / proceed with conditions / rework / stop) and conditions. Be concise (about 300 words).\n\n${contributions
          .map((c) => `<contribution agent="${c.agentId}" name="${c.name}">\n${c.text}\n</contribution>`)
          .join("\n\n")}`;
        try {
          await postStream("/api/chat", { agentId: "red-team-reviewer", messages: [{ role: "user", content: review }] }, (chunk) => {
            redTeam += chunk;
            update((r) => ({ ...r, redTeam: { status: "running", text: (r.redTeam?.text ?? "") + chunk } }));
          });
          update((r) => ({ ...r, redTeam: { status: "done", text: r.redTeam?.text ?? "" } }));
        } catch (err) {
          redTeam = "";
          update((r) => ({ ...r, redTeam: { status: "error", text: r.redTeam?.text ?? "", error: (err as Error).message } }));
        }
      }

      // 4. Elena synthesizes one combined answer.
      update((r) => ({ ...r, stage: "synthesis", synthesis: { status: "running", text: "" } }));
      await postStream(
        "/api/team/synthesize",
        { question, assumptions: plan.assumptions, contributions, redTeam: redTeam || undefined },
        (chunk) => update((r) => ({ ...r, synthesis: { ...r.synthesis, text: r.synthesis.text + chunk } })),
      );
      update((r) => ({ ...r, stage: "done", synthesis: { ...r.synthesis, status: "done" } }));
    } catch (err) {
      update((r) => ({
        ...r,
        stage: "error",
        error: (err as Error).message,
        synthesis: r.synthesis.status === "running" ? { ...r.synthesis, status: "error" } : r.synthesis,
      }));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="main">
      <div ref={topRef} />
      <div className="agent-card">
        <div className="agent-card-head">
          <span className="avatar large color-purple">E</span>
          <div>
            <h2>
              Ask the whole team <span className="muted">· routed by Elena, the Advisory Orchestrator</span>{" "}
              <ModelBadge model="opus" />
            </h2>
            <p className="voice">
              Elena frames your question, picks 1–6 experts, runs them in parallel, adds a red-team review for big
              decisions, and writes one combined answer.
            </p>
          </div>
        </div>
      </div>

      <form
        className="composer team-composer"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(input);
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void ask(input);
            }
          }}
          placeholder="Ask the whole team a question…"
          rows={3}
          disabled={busy}
        />
        <div className="composer-actions">
          <div className="examples">
            {EXAMPLES.map((ex) => (
              <button key={ex} type="button" className="chip" onClick={() => setInput(ex)} disabled={busy}>
                {ex.slice(0, 48)}…
              </button>
            ))}
          </div>
          <button type="submit" className="primary" disabled={busy || !input.trim()}>
            {busy ? "Team working…" : "Ask the team"}
          </button>
        </div>
      </form>

      <div className="runs">
        {runs.map((run) => (
          <article key={run.id} className="run">
            <header className="run-head">
              <div className="run-question">{run.question}</div>
              <div className="run-meta">
                {new Date(run.createdAt).toLocaleString()} · {run.stage}
                <button className="link-button" onClick={() => setRuns((prev) => prev.filter((r) => r.id !== run.id))} disabled={busy && run.stage !== "done" && run.stage !== "error"}>
                  Delete
                </button>
              </div>
            </header>

            {run.stage === "planning" && <div className="typing">Elena is choosing the experts…</div>}
            {run.restated && (
              <div className="plan">
                <strong>Elena's framing:</strong> {run.restated}
                {run.assumptions.length > 0 && (
                  <ul>
                    {run.assumptions.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {run.experts.length > 0 && (
              <div className="experts">
                {run.experts.map((e) => {
                  const a = agentById[e.agentId];
                  return (
                    <details key={e.agentId} className={`expert status-${e.status}`}>
                      <summary>
                        <span className="status-icon">{STATUS_ICON[e.status]}</span>
                        <span className={`avatar color-${a?.color ?? "blue"}`}>{e.name[0]}</span>
                        <strong>{e.name}</strong>&nbsp;<span className="muted">{a?.title}</span> {a && <ModelBadge model={a.model} />}
                        <span className="why">{e.why}</span>
                      </summary>
                      {e.text ? <Markdown text={e.text} /> : e.status === "running" ? <div className="typing">Working…</div> : null}
                      {e.error && <div className="error">⚠ {e.error}</div>}
                    </details>
                  );
                })}
                {run.redTeam && (
                  <details className={`expert status-${run.redTeam.status}`}>
                    <summary>
                      <span className="status-icon">{STATUS_ICON[run.redTeam.status]}</span>
                      <span className="avatar color-red">M</span>
                      <strong>Max</strong>&nbsp;<span className="muted">Red Team review</span> <ModelBadge model="opus" />
                      <span className="why">Challenges the experts' answers before Elena finalizes</span>
                    </summary>
                    {run.redTeam.text ? <Markdown text={run.redTeam.text} /> : run.redTeam.status === "running" ? <div className="typing">Reviewing…</div> : null}
                    {run.redTeam.error && <div className="error">⚠ {run.redTeam.error}</div>}
                  </details>
                )}
              </div>
            )}

            {(run.synthesis.text || run.synthesis.status === "running") && (
              <div className="synthesis">
                <div className="synthesis-title">Combined answer from Elena</div>
                {run.synthesis.text ? <Markdown text={run.synthesis.text} /> : <div className="typing">Elena is writing the combined answer…</div>}
              </div>
            )}
            {run.error && <div className="error">⚠ {run.error}</div>}
          </article>
        ))}
        {runs.length === 0 && (
          <div className="welcome muted">
            No team questions yet. Ask one above, or try an example.
          </div>
        )}
      </div>
    </section>
  );
}
