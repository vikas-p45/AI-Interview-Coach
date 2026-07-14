import express from "express";
import { uploadResume, getMyResumes, getLatestResume } from "../controllers/resumeController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/upload", protect, upload.single("resume"), uploadResume);
router.get("/", protect, getMyResumes);
router.get("/latest", protect, getLatestResume);

export default router;
