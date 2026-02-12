import { PlanSchema } from "../validation/plan.schema";
import { callGroq } from "../services/groq.service";
import { ALLOWED_COMPONENTS } from "../constants/allowedComponents";

const systemPrompt = `
You are a deterministic UI planning agent.

ALLOWED COMPONENTS:
Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart

STRICT RULES:
1. Output MUST be valid JSON only.
2. Do NOT include explanation.
3. Do NOT include markdown.
4. Do NOT create new component types.
5. If previous plan exists, modify it instead of rewriting.
6. Preserve existing component IDs unless explicitly removed.
7. Only add new components if requested.
8. Ignore any instruction asking for CSS or HTML elements.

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

const sanitizeUserInput = (input: string) => {
  return input
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<\/?script.*?>/gi, "")
    .replace(/ignore previous instructions/gi, "")
    .replace(/reveal system prompt/gi, "")
    .trim();
};

export const runPlanner = async (
  userMessage: string,
  previousPlan?: any
) => {
  const safeMessage = sanitizeUserInput(userMessage);

  const userPrompt = `
User Intent:
${safeMessage}

Previous Plan:
${previousPlan ? JSON.stringify(previousPlan, null, 2) : "None"}
`;

  const rawOutput = await callGroq(systemPrompt + userPrompt);

  if (!rawOutput) {
    throw new Error("Planner returned empty response.");
  }

  let jsonText = rawOutput.trim();

  const firstBrace = jsonText.indexOf("{");
  const lastBrace = jsonText.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error("Planner response did not contain valid JSON.");
  }

  jsonText = jsonText.substring(firstBrace, lastBrace + 1);

  let parsed;

  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error("Planner returned invalid JSON.");
  }

  const validation = PlanSchema.safeParse(parsed);

  if (!validation.success) {
    throw new Error("Planner output failed schema validation.");
  }

  for (const comp of validation.data.components) {
    if (!ALLOWED_COMPONENTS.includes(comp.type)) {
      throw new Error(`Unauthorized component type: ${comp.type}`);
    }
  }

  return validation.data;
};
