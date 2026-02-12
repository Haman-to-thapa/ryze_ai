import express from "express";
import { runPlanner } from "../agents/planner";
import { runGenerator } from "../agents/generator";
import { runExplainer } from "./explainer"; 
import {
  saveVersion,
  getVersionHistory,
  getVersionById
} from "../services/version.service";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message, previousPlan } = req.body;

    const plan = await runPlanner(message, previousPlan);

    const code = await runGenerator(plan);

    const explanation = await runExplainer(plan, code);

    // ✅ MUST await
    const version = await saveVersion(message, plan, code, explanation);

    res.json({
      success: true,
      versionId: version.versionId,
      plan,
      code,
      explanation
    });

  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

router.get("/history", async (req, res) => {
  try {
    const history = await getVersionHistory();

    res.json({
      success: true,
      history
    });

  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

router.post("/rollback", async (req, res) => {
  try {
    const { versionId } = req.body;

    const version = await getVersionById(versionId);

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

  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
