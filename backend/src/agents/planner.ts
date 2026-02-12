import { PlanSchema } from "../validation/plan.schema";
import { callGroq } from "../services/groq.service";

const systemPrompt = `
You are a UI planning agent.

You may ONLY use these components:
Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart

Output must be strict JSON.
Do not generate JSX.
Do not explain.
Do not create new component types.
`;

export const runPlanner = async (
  userMessage: string,
  previousPlan?: any
) => {
  const userPrompt = `
User Intent:
${userMessage}

Previous Plan:
${previousPlan ? JSON.stringify(previousPlan) : "None"}
`;

  const rawOutput = await callGroq(systemPrompt + userPrompt);

  let parsed;

  try {
    parsed = JSON.parse(rawOutput);
  } catch (err) {
    throw new Error("Planner output is not valid JSON.");
  }

  const validation = PlanSchema.safeParse(parsed);

  if (!validation.success) {
    throw new Error("Planner output failed schema validation.");
  }

  return validation.data;
};
