import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    interview: { type: mongoose.Schema.Types.ObjectId, ref: "Interview", required: true },
    overallScore: { type: Number, required: true },
    communicationScore: { type: Number, required: true },
    technicalScore: { type: Number, required: true },
    confidenceScore: { type: Number, required: true },
    strengths: [{ type: String }],
    weakTopics: [{ type: String }],
    suggestions: [{ type: String }],
    perQuestionFeedback: [
      {
        question: String,
        answer: String,
        score: Number,
        feedback: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Result", resultSchema);
