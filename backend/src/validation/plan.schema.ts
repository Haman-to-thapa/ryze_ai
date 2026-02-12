import { z } from "zod";

export const ComponentSchema = z.object({
  id: z.string(),
  type: z.enum([
    "Button",
    "Card",
    "Input",
    "Table",
    "Modal",
    "Sidebar",
    "Navbar",
    "Chart"
  ]),
  props: z.record(z.string(), z.any()).optional(),
  children: z.array(z.string()).optional()
});

export const PlanSchema = z.object({
  layout: z.string(),
  components: z.array(ComponentSchema)
});

export type PlanType = z.infer<typeof PlanSchema>;
// console.log("PlanSchema:", PlanSchema);
