"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateGeneratedCode = void 0;
const allowedComponents_1 = require("../constants/allowedComponents");
const validateGeneratedCode = (code) => {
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
    const usedComponents = new Set();
    let match;
    while ((match = componentRegex.exec(trimmedCode)) !== null) {
        usedComponents.add(match[1]);
    }
    for (const comp of usedComponents) {
        if (!allowedComponents_1.ALLOWED_COMPONENTS.includes(comp)) {
            throw new Error(`Unauthorized component used: ${comp}`);
        }
    }
};
exports.validateGeneratedCode = validateGeneratedCode;
