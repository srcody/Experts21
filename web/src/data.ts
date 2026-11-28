import generated from "./generated/agents.json";
import type { Agent } from "./types";

export const agents = generated.agents as Agent[];
export const groups = generated.groups as string[];
export const agentById: Record<string, Agent> = Object.fromEntries(agents.map((a) => [a.id, a]));
export const generatedAt = generated.generatedAt as string;
