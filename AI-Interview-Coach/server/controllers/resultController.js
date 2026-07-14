import Result from "../models/Result.js";
import Interview from "../models/Interview.js";

// GET /api/result/:interviewId
export const getResultByInterview = async (req, res) => {
  try {
    const result = await Result.findOne({ interview: req.params.interviewId }).populate("interview");
    if (!result) return res.status(404).json({ message: "Result not found" });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/result/dashboard
export const getDashboard = async (req, res) => {
  try {
    const results = await Result.find({ user: req.user.id }).populate("interview").sort({ createdAt: -1 });

    if (results.length === 0) {
      return res.json({
        totalInterviews: 0,
        bestScore: 0,
        averageScore: 0,
        weakTopics: [],
        progress: [],
        recent: [],
      });
    }

    const totalInterviews = results.length;
    const bestScore = Math.max(...results.map((r) => r.overallScore));
    const averageScore = Math.round(results.reduce((sum, r) => sum + r.overallScore, 0) / totalInterviews);

    const weakTopicCounts = {};
    results.forEach((r) => r.weakTopics.forEach((t) => (weakTopicCounts[t] = (weakTopicCounts[t] || 0) + 1)));
    const weakTopics = Object.entries(weakTopicCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([topic]) => topic);

    const progress = results
      .slice()
      .reverse()
      .map((r) => ({
        date: r.createdAt,
        overallScore: r.overallScore,
        role: r.interview?.role || "Interview",
      }));

    const recent = results.slice(0, 5).map((r) => ({
      id: r._id,
      interviewId: r.interview?._id,
      role: r.interview?.role,
      overallScore: r.overallScore,
      date: r.createdAt,
    }));

    res.json({ totalInterviews, bestScore, averageScore, weakTopics, progress, recent });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
