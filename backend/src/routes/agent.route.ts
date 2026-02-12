import express from "express";
import { runPlanner } from "../agents/planner";
import { runGenerator } from "../agents/generator";
import { runExplainer } from "./explainer"; 

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message, previousPlan } = req.body;

    const plan = await runPlanner(message, previousPlan);

    const code = await runGenerator(plan);

    const explanation = await runExplainer(plan, code);

    res.json({
      success: true,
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

export default router;
