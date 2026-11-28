// POST /api/chat  { agentId, messages: [{role, content}, ...] }
// Streams one expert's answer. The system prompt (persona, instructions, skills,
// knowledge files, research) is built at build time and chosen here by agentId,
// so the browser can't change it.
import type { Config } from "@netlify/functions";
import { agentPrompt, checkAccess, describeError, effortFor, jsonError, modelFor, readJson, streamClaude, validateMessages } from "../lib/claude";

export default async (req: Request): Promise<Response> => {
  try {
    checkAccess(req);
    const body = (await readJson(req)) as { agentId?: unknown; messages?: unknown };
    const agent = agentPrompt(body.agentId);
    const messages = validateMessages(body.messages);
    return streamClaude({
      model: modelFor(agent.tier),
      effort: effortFor(agent.tier),
      system: agent.prompt,
      messages,
    });
  } catch (err) {
    const { status, message } = describeError(err);
    return jsonError(status, message);
  }
};

export const config: Config = { path: "/api/chat" };
