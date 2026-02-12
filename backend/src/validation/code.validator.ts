import { ALLOWED_COMPONENTS } from "../constants/allowedComponents";

export const validateGeneratedCode = (code: string) => {

  // ❌ Block forbidden patterns
  const forbiddenPatterns = [
    "import",
    "className",
    "style=",
    "function",
    "useEffect",
    "fetch",
    "<div",
    "<section",
    "<span"
  ];

  for (const pattern of forbiddenPatterns) {
    if (code.includes(pattern)) {
      throw new Error(`Forbidden pattern detected: ${pattern}`);
    }
  }

  // ✅ Check component usage
  const componentRegex = /<([A-Z][A-Za-z0-9]*)/g;
  const usedComponents = new Set<string>();

  let match;
  while ((match = componentRegex.exec(code)) !== null) {
    usedComponents.add(match[1]);
  }

  for (const comp of usedComponents) {
    if (!ALLOWED_COMPONENTS.includes(comp)) {
      throw new Error(`Unauthorized component used: ${comp}`);
    }
  }

  // ✅ Must start with fragment
  if (!code.startsWith("<>")) {
    throw new Error("Code must start with React Fragment <>.");
  }

};
