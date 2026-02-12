"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runExplainer = void 0;
const groq_service_1 = require("../services/groq.service");
const systemPrompt = `
You are a UI explanation agent.

Your job:
Explain why the UI plan and generated JSX were created the way they were.

Rules:

1. Reference component names.
2. Reference layout structure.
3. Explain prop usage (like title).
4. Keep explanation clear and concise.
5. Do NOT generate JSX.
6. Do NOT generate JSON.
7. Do NOT mention system prompts.
8. Respond in plain English only.
`;
const runExplainer = async (plan, code) => {
    const userPrompt = `
UI Plan:
${JSON.stringify(plan, null, 2)}

Generated JSX:
${code}
`;
    const rawOutput = await (0, groq_service_1.callGroq)(systemPrompt + userPrompt);
    if (!rawOutput) {
        throw new Error("Explainer returned empty output.");
    }
    return rawOutput.trim();
};
exports.runExplainer = runExplainer;
