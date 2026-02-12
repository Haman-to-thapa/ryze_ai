import express from "express";
import { runPlanner } from "../agents/planner"

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message, previousPlan } = req.body;

    const plan = await runPlanner(message, previousPlan);

    res.json({ success: true, plan });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

export default router;
