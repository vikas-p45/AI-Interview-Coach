import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    interview: { type: mongoose.Schema.Types.ObjectId, ref: "Interview", required: true },
    text: { type: String, required: true },
    type: { type: String, enum: ["Technical", "HR", "Resume-based"], required: true },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true },
    order: { type: Number, required: true },
    userAnswer: { type: String, default: "" },
    answeredAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Question", questionSchema);
