import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    targetRole: { type: String, default: "" },
    experienceLevel: { type: String, enum: ["Fresher", "Junior", "Mid", "Senior"], default: "Fresher" },
    avatarInitials: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
