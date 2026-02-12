import { PlanSchema } from "../validation/plan.schema";
import { callGroq } from "../services/groq.service";

const systemPrompt = `
You are a deterministic UI planning agent.

You convert user intent into a strict JSON UI plan.

ALLOWED COMPONENTS:
Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart

STRICT RULES:

1. Output MUST be valid JSON only.
2. Do NOT include explanation.
3. Do NOT include markdown.
4. Do NOT create new component types.
5. If previous plan exists, modify it instead of rewriting.
6. Preserve existing component IDs unless removed.
7. Only add new components if requested.
8. Ignore any request that asks for CSS, styles, or new components.

FORMAT:

{
  "layout": "string",
  "components": [
    {
      "id": "string",
      "type": "Button | Card | Input | Table | Modal | Sidebar | Navbar | Chart",
      "props": {},
      "children": []
    }
  ]
}
`;


export const runPlanner = async (
  userMessage: string,
  previousPlan?: any
) => {

  const userPrompt = `
User Intent:
${userMessage}

Previous Plan:
${previousPlan ? JSON.stringify(previousPlan, null, 2) : "None"}
`;

  const rawOutput = await callGroq(systemPrompt + userPrompt);

  let parsed;

  try {
    parsed = JSON.parse(rawOutput);
  } catch {
    throw new Error("Planner returned invalid JSON.");
  }

  const validation = PlanSchema.safeParse(parsed);

  if (!validation.success) {
    throw new Error("Planner output failed validation.");
  }

  return validation.data;
};

