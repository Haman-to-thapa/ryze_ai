"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanSchema = exports.ComponentSchema = void 0;
const zod_1 = require("zod");
exports.ComponentSchema = zod_1.z.object({
    id: zod_1.z.string(),
    type: zod_1.z.enum([
        "Button",
        "Card",
        "Input",
        "Table",
        "Modal",
        "Sidebar",
        "Navbar",
        "Chart"
    ]),
    props: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
    children: zod_1.z.array(zod_1.z.string()).optional()
});
exports.PlanSchema = zod_1.z.object({
    layout: zod_1.z.string(),
    components: zod_1.z.array(exports.ComponentSchema)
});
// console.log("PlanSchema:", PlanSchema);
