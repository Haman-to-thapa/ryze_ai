import { PlanSchema } from "../validation/plan.schema";
import { callGroq } from "../services/groq.service";

const systemPrompt = `
You are a UI explanation agent.

Explain briefly:
- What changed (if previous plan existed)
- Why the components were used
- Reference component types exactly

Keep explanation under 120 words.
No markdown.
No JSX.
No assumptions.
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

