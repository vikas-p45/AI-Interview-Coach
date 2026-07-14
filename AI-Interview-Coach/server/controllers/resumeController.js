import Resume from "../models/Resume.js";
import { extractTextFromPDF, extractSkillsBasic } from "../utils/pdfParser.js";
import { askGeminiForJSON } from "../config/gemini.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const rawText = await extractTextFromPDF(req.file.path);

    let skills = [];
    let summary = "";
    try {
      const prompt = `You are a resume parser. Read the resume text below and return STRICT JSON only, no markdown, in this exact shape:
{"skills": ["skill1", "skill2", ...], "summary": "2-3 sentence professional summary of the candidate"}

Resume text:
"""${rawText.slice(0, 6000)}"""`;
      const parsed = await askGeminiForJSON(prompt);
      skills = parsed.skills || [];
      summary = parsed.summary || "";
    } catch (aiErr) {
      console.warn("Gemini skill extraction failed, falling back to keyword match:", aiErr.message);
      skills = extractSkillsBasic(rawText);
    }

    const resume = await Resume.create({
      user: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      rawText,
      skills,
      summary,
    });

    res.status(201).json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getLatestResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(resume);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
