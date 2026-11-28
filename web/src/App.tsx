import { useEffect, useState } from "react";
import { agentById, agents } from "./data";
import { usePersistentState } from "./storage";
import type { ChatMessage, TeamRun } from "./types";
import { Sidebar } from "./components/Sidebar";
import { ChatView } from "./components/ChatView";
import { TeamView } from "./components/TeamView";

export default function App() {
  const [selected, setSelected] = usePersistentState<string>("experts21.selected", "team");
  const [chats, setChats] = usePersistentState<Record<string, ChatMessage[]>>("experts21.chats", {});
  const [runs, setRuns] = usePersistentState<TeamRun[]>("experts21.teamRuns", []);
  const [menuOpen, setMenuOpen] = useState(false);

  // On page load, mark team runs that were still in progress as interrupted.
  useEffect(() => {
    setRuns((prev) =>
      prev.map((r) =>
        r.stage !== "done" && r.stage !== "error" ? { ...r, stage: "error", error: "Interrupted (page was reloaded)." } : r,
      ),
    );
    // Clear assistant turns left pending by a reload.
    setChats((prev) =>
      Object.fromEntries(
        Object.entries(prev).map(([k, msgs]) => [
          k,
          msgs.map((m) => (m.pending ? { ...m, pending: false, error: m.error ?? "Interrupted (page was reloaded)." } : m)),
        ]),
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const agent = selected === "team" ? undefined : agentById[selected];
  const current = agent ? agent.id : "team";

  return (
    <div className="app">
      <button className="menu-toggle" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle agent list">
        ☰ {agent ? agent.firstName : "Team"}
      </button>
      <Sidebar
        selected={current}
        open={menuOpen}
        onSelect={(id) => {
          setSelected(id);
          setMenuOpen(false);
        }}
      />
      {agent ? (
        <ChatView
          key={agent.id}
          agent={agent}
          messages={chats[agent.id] ?? []}
          setMessages={(fn) => setChats((prev) => ({ ...prev, [agent.id]: fn(prev[agent.id] ?? []) }))}
        />
      ) : (
        <TeamView runs={runs} setRuns={(fn) => setRuns((prev) => fn(prev).slice(0, 20))} />
      )}
      {agents.length === 0 && <div className="error">No agents were found at build time.</div>}
    </div>
  );
}
