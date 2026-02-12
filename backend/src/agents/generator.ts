import { validateGeneratedCode } from "../validation/code.validator";

export const runGenerator = async (plan: any) => {

  let jsx = "<>\n";

  for (const component of plan.components) {

    const { type, props } = component;

    if (props && Object.keys(props).length > 0) {

      const propString = Object.entries(props)
        .map(([key, value]) => `${key}="${value}"`)
        .join(" ");

      jsx += `  <${type} ${propString} />\n`;

    } else {

      jsx += `  <${type} />\n`;

    }
  }

  jsx += "</>";

  validateGeneratedCode(jsx);

  return jsx;
};
