import Interview from "../models/Interview.js";
import Question from "../models/Question.js";
import Resume from "../models/Resume.js";
import Result from "../models/Result.js";
import { askGeminiForJSON } from "../config/gemini.js";

// POST /api/interview/generate/questions
export const generateQuestions = async (req, res) => {
  try {
    const { role, mode, difficulty, voiceMode, resumeId, count = 6 } = req.body;

    let resumeContext = "";
    let resume = null;
    if (resumeId) {
      resume = await Resume.findById(resumeId);
      if (resume) {
        resumeContext = `Candidate skills: ${resume.skills.join(", ")}. Summary: ${resume.summary}`;
      }
    }

    const interview = await Interview.create({
      user: req.user.id,
      resume: resume ? resume._id : undefined,
      role: role || "Software Engineer",
      mode: mode || "Mixed",
      difficulty: difficulty || "Medium",
      voiceMode: !!voiceMode,
    });

    const prompt = `You are an expert technical interviewer. Generate ${count} interview questions for a candidate applying for the role "${role}".
Interview mode: ${mode} (Technical / HR / Mixed).
Difficulty: ${difficulty} (Easy/Medium/Hard).
${resumeContext ? "Use this resume context to personalize some questions: " + resumeContext : ""}

Return STRICT JSON only, no markdown, in this exact array shape:
[{"text": "question text", "type": "Technical" | "HR" | "Resume-based", "difficulty": "Easy" | "Medium" | "Hard"}]

If mode is "Mixed", vary types across Technical, HR, and Resume-based (only include Resume-based if resume context was given). Make questions realistic, specific, and progressively challenging.`;

    const generated = await askGeminiForJSON(prompt);

    const questionDocs = await Question.insertMany(
      generated.map((q, idx) => ({
        interview: interview._id,
        text: q.text,
        type: q.type || "Technical",
        difficulty: q.difficulty || difficulty || "Medium",
        order: idx + 1,
      }))
    );

    res.status(201).json({ interview, questions: questionDocs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/interview/:id/questions
export const getInterviewQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ interview: req.params.id }).sort({ order: 1 });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/interview/submit/answer
export const submitAnswer = async (req, res) => {
  try {
    const { questionId, answer } = req.body;
    const question = await Question.findById(questionId);
    if (!question) return res.status(404).json({ message: "Question not found" });

    question.userAnswer = answer;
    question.answeredAt = new Date();
    await question.save();

    res.json(question);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/interview/:id/complete -> generates AI feedback + Result
export const completeInterview = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview) return res.status(404).json({ message: "Interview not found" });

    const questions = await Question.find({ interview: interview._id }).sort({ order: 1 });

    const qaPairs = questions.map((q) => ({ question: q.text, answer: q.userAnswer || "(no answer given)" }));

    const prompt = `You are an expert interview coach evaluating a candidate's mock interview for the role "${interview.role}".
Here are the question/answer pairs:
${JSON.stringify(qaPairs)}

Evaluate the candidate and return STRICT JSON only, no markdown, in this exact shape:
{
  "overallScore": 0-100,
  "communicationScore": 0-100,
  "technicalScore": 0-100,
  "confidenceScore": 0-100,
  "strengths": ["short bullet", ...],
  "weakTopics": ["topic candidate struggled with", ...],
  "suggestions": ["actionable improvement tip", ...],
  "perQuestionFeedback": [{"question": "...", "answer": "...", "score": 0-100, "feedback": "short feedback"}]
}
Base confidenceScore on answer completeness, specificity, and use of concrete examples (since this is text-based, do not mention tone of voice). Be constructive but honest.`;

    const feedback = await askGeminiForJSON(prompt);

    const result = await Result.create({
      user: req.user.id,
      interview: interview._id,
      overallScore: feedback.overallScore,
      communicationScore: feedback.communicationScore,
      technicalScore: feedback.technicalScore,
      confidenceScore: feedback.confidenceScore,
      strengths: feedback.strengths || [],
      weakTopics: feedback.weakTopics || [],
      suggestions: feedback.suggestions || [],
      perQuestionFeedback: feedback.perQuestionFeedback || [],
    });

    interview.status = "completed";
    await interview.save();

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/interview/history
export const getInterviewHistory = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(interviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
