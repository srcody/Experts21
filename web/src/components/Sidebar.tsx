import { useMemo, useState } from "react";
import { agents, groups } from "../data";
import { getAccessCode, setAccessCode } from "../api";
import { ModelBadge } from "./ModelBadge";

interface Props {
  selected: string;
  onSelect: (id: string) => void;
  open: boolean;
}

export function Sidebar({ selected, onSelect, open }: Props) {
  const [filter, setFilter] = useState("");
  const [code, setCode] = useState(getAccessCode());
  const [showSettings, setShowSettings] = useState(false);

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return agents;
    return agents.filter((a) =>
      [a.firstName, a.title, a.id, a.voice, a.style, a.model, a.group].join(" ").toLowerCase().includes(q),
    );
  }, [filter]);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <span className="brand-cup">☕</span>
        <div>
          <div className="brand-title">Experts21</div>
          <div className="brand-sub">Miami specialty coffee advisory team</div>
        </div>
      </div>

      <button className={`team-button ${selected === "team" ? "active" : ""}`} onClick={() => onSelect("team")}>
        <span className="team-icon">👥</span>
        <span>
          <strong>Ask the whole team</strong>
          <small>Elena picks the experts and combines their answers</small>
        </span>
      </button>

      <input
        className="filter"
        placeholder="Filter by name, role, model…"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        aria-label="Filter agents"
      />

      <nav className="agent-list">
        {groups.map((g) => {
          const inGroup = visible.filter((a) => a.group === g);
          if (!inGroup.length) return null;
          return (
            <div key={g} className="group">
              <div className="group-title">{g}</div>
              {inGroup.map((a) => (
                <button
                  key={a.id}
                  className={`agent-item ${selected === a.id ? "active" : ""}`}
                  onClick={() => onSelect(a.id)}
                  title={a.description}
                >
                  <span className={`avatar color-${a.color}`}>{a.firstName[0]}</span>
                  <span className="agent-text">
                    <span className="agent-name">
                      {a.firstName} <ModelBadge model={a.model} />
                    </span>
                    <span className="agent-title">{a.title}</span>
                    <span className="agent-voice">{a.voice}</span>
                  </span>
                </button>
              ))}
            </div>
          );
        })}
        {visible.length === 0 && <div className="empty">No agents match.</div>}
      </nav>

      <div className="sidebar-footer">
        <button className="link-button" onClick={() => setShowSettings((s) => !s)}>
          {showSettings ? "Hide" : "Access code"}
        </button>
        {showSettings && (
          <div className="settings">
            <label htmlFor="code">Access code (only if the site owner set ACCESS_CODE)</label>
            <input
              id="code"
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onBlur={() => setAccessCode(code)}
              placeholder="Leave blank if not required"
            />
          </div>
        )}
      </div>
    </aside>
  );
}
