import { callGroq } from "../services/groq.service";
import { validateGeneratedCode } from "../validation/code.validator"; 

const systemPrompt = `
You are a UI code generation agent.

Your task:
Convert a structured UI plan into valid React JSX.

STRICT RULES:

1. You may ONLY use these components:
Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart

2. Do NOT create new components.
3. Do NOT use div, section, span or any HTML elements.
4. Do NOT generate imports.
5. Do NOT use className or style.
6. Do NOT generate explanations.
7. Output only JSX fragment.
8. Wrap everything inside a React Fragment: <> ... </>

Return JSX only.
`;

export const runGenerator = async (plan: any) => {

  const userPrompt = `
Here is the UI plan:
${JSON.stringify(plan, null, 2)}
`;

  const rawOutput = await callGroq(systemPrompt + userPrompt);

  if (!rawOutput) {
    throw new Error("Generator returned empty output.");
  }

  const cleanedOutput = rawOutput.trim();

  // Validate before returning
  validateGeneratedCode(cleanedOutput);

  return cleanedOutput;
};
