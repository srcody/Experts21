export interface KnowledgeFile {
  path: string;
  included: boolean;
  reason?: string;
}

export interface Agent {
  id: string;
  firstName: string;
  title: string;
  description: string;
  model: string;
  voice: string;
  style: string;
  color: string;
  group: string;
  skills: string[];
  knowledge: KnowledgeFile[];
  docs: string[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  model?: string;
  error?: string;
  pending?: boolean;
}

export type StepStatus = "waiting" | "running" | "done" | "error";

export interface ExpertRun {
  agentId: string;
  name: string;
  why: string;
  brief: string;
  status: StepStatus;
  text: string;
  error?: string;
}

export interface TeamRun {
  id: string;
  question: string;
  createdAt: string;
  stage: "planning" | "experts" | "red-team" | "synthesis" | "done" | "error";
  restated?: string;
  assumptions: string[];
  experts: ExpertRun[];
  redTeam?: { status: StepStatus; text: string; error?: string };
  synthesis: { status: StepStatus; text: string; error?: string };
  error?: string;
}
