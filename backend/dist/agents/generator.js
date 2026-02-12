"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runGenerator = void 0;
const code_validator_1 = require("../validation/code.validator");
const runGenerator = async (plan) => {
    let jsx = "<>\n";
    for (const component of plan.components) {
        const { type, props } = component;
        if (props && Object.keys(props).length > 0) {
            const propString = Object.entries(props)
                .map(([key, value]) => `${key}="${value}"`)
                .join(" ");
            jsx += `  <${type} ${propString} />\n`;
        }
        else {
            jsx += `  <${type} />\n`;
        }
    }
    jsx += "</>";
    (0, code_validator_1.validateGeneratedCode)(jsx);
    return jsx;
};
exports.runGenerator = runGenerator;
