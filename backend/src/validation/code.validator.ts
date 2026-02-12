import { ALLOWED_COMPONENTS } from "../constants/allowedComponents";

export const validateGeneratedCode = (code: string) => {

  const trimmedCode = code.trim();

  if (!trimmedCode) {
    throw new Error("Generated code is empty.");
  }

  const forbiddenPatterns = [
    "import",
    "className",
    "style=",
    "function",
    "useEffect",
    "fetch",
    "<div",
    "<section",
    "<span",
    "dangerouslySetInnerHTML"
  ];

  for (const pattern of forbiddenPatterns) {
    if (trimmedCode.includes(pattern)) {
      throw new Error(`Forbidden pattern detected: ${pattern}`);
    }
  }

  if (!trimmedCode.startsWith("<>") || !trimmedCode.endsWith("</>")) {
    throw new Error("Code must be wrapped in a React Fragment <>...</>.");
  }

  const componentRegex = /<([A-Z][A-Za-z0-9]*)/g;
  const usedComponents = new Set<string>();

  let match;
  while ((match = componentRegex.exec(trimmedCode)) !== null) {
    usedComponents.add(match[1]);
  }

  for (const comp of usedComponents) {
    if (!ALLOWED_COMPONENTS.includes(comp)) {
      throw new Error(`Unauthorized component used: ${comp}`);
    }
  }
};
