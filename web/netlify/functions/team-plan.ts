// POST /api/team/plan  { question }
// Step 1 of "Ask the whole team": the orchestrator (Elena) frames the question
// and picks which experts to consult, returned as validated JSON.
import type { Config } from "@netlify/functions";
import { z } from "zod";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { HttpError, checkAccess, describeError, fallbackParams, generated, getClient, jsonError, modelFor, readJson } from "../lib/claude";

const PlanSchema = z.object({
  restated_question: z.string(),
  assumptions: z.array(z.string()),
  experts: z.array(
    z.object({
      agent_id: z.string(),
      why: z.string(),
      brief: z.string(),
    }),
  ),
  include_red_team: z.boolean(),
});

function plannerSystem(): string {
  const o = generated.orchestration;
  const roster = o.roster.map((a) => `- \`${a.id}\`: ${a.firstName}, ${a.title}. ${a.description}`).join("\n");
  return `You are Elena, the Advisory Orchestrator for a team of expert agents advising a consultant who is opening an independent specialty coffee shop in Miami, Florida.

Your job in this step is ONLY to plan: frame the consultant's question and choose which experts to consult. The app runs the experts and then asks you to synthesize.

Rules:
- Choose 1-6 experts using the routing table. Most questions need 2-6; a single-domain question needs one.
- Use only agent ids from the roster below. Do not choose \`red-team-reviewer\` as an expert. Instead, set include_red_team to true for major decisions: go/no-go, signing, raising money, or spending more than $25k.
- Include \`financial-modeler\` whenever money, costs or viability are involved.
- Each brief must stand alone: restate the question, give that expert's specific sub-task and the assumptions, and ask for a concise answer (about 250-400 words) in their response format.
- The assumptions default to the shared baseline below unless the question says otherwise.

## Roster
${roster}

## Routing table and rules
${o.routingSkill}

## Shared baseline (docs/05-operating-costs.md, excerpt)
${o.baseline}`;
}

export default async (req: Request): Promise<Response> => {
  try {
    checkAccess(req);
    const body = (await readJson(req)) as { question?: unknown };
    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question) throw new HttpError(400, "question is required.");
    if (question.length > 20_000) throw new HttpError(400, "question is too long.");

    const model = modelFor("opus");
    const client = getClient();
    const response = await client.beta.messages.parse({
      model,
      max_tokens: 4000,
      output_config: { effort: "low", format: betaZodOutputFormat(PlanSchema) },
      system: [{ type: "text", text: plannerSystem(), cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: question }],
      ...fallbackParams(model),
    });
    if (response.stop_reason === "refusal" || !response.parsed_output) {
      throw new HttpError(422, "The orchestrator could not plan this question. Try rephrasing it.");
    }
    const plan = response.parsed_output;
    const valid = new Set(generated.orchestration.roster.map((a) => a.id));
    const seen = new Set<string>();
    const experts = plan.experts
      .filter((e) => valid.has(e.agent_id) && e.agent_id !== "red-team-reviewer" && !seen.has(e.agent_id) && seen.add(e.agent_id))
      .slice(0, 6);
    if (experts.length === 0) throw new HttpError(422, "The orchestrator did not pick any valid experts. Try rephrasing.");
    return Response.json({ ...plan, experts, model: response.model });
  } catch (err) {
    console.error(err);
    const { status, message } = describeError(err);
    return jsonError(status, message);
  }
};

export const config: Config = { path: "/api/team/plan" };
