import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    resume: { type: mongoose.Schema.Types.ObjectId, ref: "Resume" },
    role: { type: String, required: true },
    mode: { type: String, enum: ["Technical", "HR", "Mixed"], default: "Mixed" },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Medium" },
    voiceMode: { type: Boolean, default: false },
    status: { type: String, enum: ["in-progress", "completed"], default: "in-progress" },
  },
  { timestamps: true }
);

export default mongoose.model("Interview", interviewSchema);
