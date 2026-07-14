import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Trophy, AlertTriangle, Lightbulb } from "lucide-react";
import api from "../services/api.js";
import ScoreCard from "../components/ScoreCard.jsx";

const Result = () => {
  const { interviewId } = useParams();
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/result/${interviewId}`)
      .then(({ data }) => setResult(data))
      .catch((err) => setError(err.response?.data?.message || "Could not load result"));
  }, [interviewId]);

  if (error) return <div className="max-w-2xl mx-auto px-6 py-24 text-center text-rose-400">{error}</div>;
  if (!result) return <div className="max-w-2xl mx-auto px-6 py-24 text-center text-slate-400">Loading your results...</div>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="flex items-center gap-3 mb-2">
        <Trophy size={22} className="text-warn" />
        <h1 className="font-display text-3xl font-semibold">Your interview results</h1>
      </div>
      <p className="text-slate-400 mb-8">{result.interview?.role} · {result.interview?.mode} · {result.interview?.difficulty}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <ScoreCard label="Overall" score={result.overallScore} />
        <ScoreCard label="Communication" score={result.communicationScore} />
        <ScoreCard label="Technical" score={result.technicalScore} />
        <ScoreCard label="Confidence" score={result.confidenceScore} />
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="card p-6">
          <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Trophy size={16} className="text-accent2" /> Strengths</h3>
          <ul className="space-y-2">
            {result.strengths.map((s, i) => <li key={i} className="text-sm text-slate-300">• {s}</li>)}
          </ul>
        </div>
        <div className="card p-6">
          <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><AlertTriangle size={16} className="text-warn" /> Weak topics</h3>
          <ul className="space-y-2">
            {result.weakTopics.map((s, i) => <li key={i} className="text-sm text-slate-300">• {s}</li>)}
          </ul>
        </div>
      </div>

      <div className="card p-6 mb-10">
        <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Lightbulb size={16} className="text-accent" /> Suggestions to improve</h3>
        <ul className="space-y-2">
          {result.suggestions.map((s, i) => <li key={i} className="text-sm text-slate-300">• {s}</li>)}
        </ul>
      </div>

      <div className="card p-6 mb-10">
        <h3 className="font-display font-semibold mb-4">Question-by-question feedback</h3>
        <div className="space-y-5">
          {result.perQuestionFeedback.map((qf, i) => (
            <div key={i} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
              <p className="font-medium text-sm mb-1">{i + 1}. {qf.question}</p>
              <p className="text-slate-400 text-sm mb-2">Your answer: {qf.answer}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-accent/15 text-accent px-2 py-0.5 rounded-full">Score: {qf.score}</span>
              </div>
              <p className="text-sm text-slate-300 mt-2">{qf.feedback}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/start-interview" className="btn-primary">Practice again</Link>
        <Link to="/dashboard" className="btn-secondary">Go to dashboard</Link>
      </div>
    </div>
  );
};

export default Result;
