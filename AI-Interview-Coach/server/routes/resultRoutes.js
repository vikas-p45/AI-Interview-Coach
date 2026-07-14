import express from "express";
import { getResultByInterview, getDashboard } from "../controllers/resultController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/dashboard", protect, getDashboard);
router.get("/:interviewId", protect, getResultByInterview);

export default router;
