"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const planner_1 = require("../agents/planner");
const generator_1 = require("../agents/generator");
const explainer_1 = require("./explainer");
const version_service_1 = require("../services/version.service");
const router = express_1.default.Router();
router.post("/", async (req, res) => {
    try {
        const { message, previousPlan } = req.body;
        const plan = await (0, planner_1.runPlanner)(message, previousPlan);
        const code = await (0, generator_1.runGenerator)(plan);
        const explanation = await (0, explainer_1.runExplainer)(plan, code);
        // ✅ MUST await
        const version = await (0, version_service_1.saveVersion)(message, plan, code, explanation);
        res.json({
            success: true,
            versionId: version.versionId,
            plan,
            code,
            explanation
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});
router.get("/history", async (req, res) => {
    try {
        const history = await (0, version_service_1.getVersionHistory)();
        res.json({
            success: true,
            history
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});
router.post("/rollback", async (req, res) => {
    try {
        const { versionId } = req.body;
        const version = await (0, version_service_1.getVersionById)(versionId);
        if (!version) {
            return res.status(404).json({
                success: false,
                error: "Version not found"
            });
        }
        res.json({
            success: true,
            version
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});
exports.default = router;
