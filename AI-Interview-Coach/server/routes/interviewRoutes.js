import express from "express";
import {
  generateQuestions,
  getInterviewQuestions,
  submitAnswer,
  completeInterview,
  getInterviewHistory,
} from "../controllers/interviewController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/generate/questions", protect, generateQuestions);
router.get("/:id/questions", protect, getInterviewQuestions);
router.post("/submit/answer", protect, submitAnswer);
router.post("/:id/complete", protect, completeInterview);
router.get("/history", protect, getInterviewHistory);

export default router;
