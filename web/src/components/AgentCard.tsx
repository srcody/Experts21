import { useState } from "react";
import type { Agent } from "../types";
import { ModelBadge } from "./ModelBadge";

export function AgentCard({ agent }: { agent: Agent }) {
  const [expanded, setExpanded] = useState(false);
  const ownFiles = agent.knowledge.filter((k) => !k.path.endsWith("README.md"));
  return (
    <div className="agent-card">
      <div className="agent-card-head">
        <span className={`avatar large color-${agent.color}`}>{agent.firstName[0]}</span>
        <div>
          <h2>
            {agent.firstName} <span className="muted">· {agent.title}</span> <ModelBadge model={agent.model} />
          </h2>
          <p className="voice">“{agent.voice}”</p>
        </div>
        <button className="link-button" onClick={() => setExpanded((e) => !e)}>
          {expanded ? "Less" : "About"}
        </button>
      </div>
      {expanded && (
        <div className="agent-card-body">
          <p><strong>When to ask:</strong> {agent.description}</p>
          <p><strong>Working style:</strong> {agent.style}</p>
          <p><strong>Skills:</strong> {agent.skills.join(", ")}</p>
          <div className="para">
            <strong>Knowledge files:</strong>{" "}
            {ownFiles.length === 0 ? (
              <span className="muted">none yet (only READMEs). Add documents to knowledge/{agent.id}/ or knowledge/shared/ and redeploy.</span>
            ) : (
              <ul className="files">
                {ownFiles.map((k) => (
                  <li key={k.path} className={k.included ? "" : "muted"}>
                    <code>{k.path}</code> {k.included ? "✓" : `(not loaded: ${k.reason})`}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p><strong>Research:</strong> {agent.docs.join(", ")}</p>
        </div>
      )}
    </div>
  );
}
