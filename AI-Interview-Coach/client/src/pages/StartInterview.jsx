import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, Keyboard } from "lucide-react";
import api from "../services/api.js";

const roles = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Data Analyst", "Product Manager", "Other"];
const modes = ["Technical", "HR", "Mixed"];
const difficulties = ["Easy", "Medium", "Hard"];

const StartInterview = () => {
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [role, setRole] = useState(roles[0]);
  const [mode, setMode] = useState("Mixed");
  const [difficulty, setDifficulty] = useState("Medium");
  const [voiceMode, setVoiceMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/resume/latest").then(({ data }) => setResume(data)).catch(() => {});
  }, []);

  const handleStart = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/interview/generate/questions", {
        role,
        mode,
        difficulty,
        voiceMode,
        resumeId: resume?._id,
      });
      navigate(`/ai-interview/${data.interview._id}`, { state: { questions: data.questions, voiceMode } });
    } catch (err) {
      setError(err.response?.data?.message || "Could not generate questions. Check your Gemini API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-2">Set up your interview</h1>
      <p className="text-slate-400 mb-8">
        {resume ? `Using resume: ${resume.fileName}` : "No resume on file — questions will be role-based only."}
      </p>

      <div className="card p-8 flex flex-col gap-6">
        <div>
          <label className="text-sm text-slate-300 mb-2 block">Target role</label>
          <select className="input-field" value={role} onChange={(e) => setRole(e.target.value)}>
            {roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Interview type</label>
          <div className="grid grid-cols-3 gap-2">
            {modes.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-2.5 rounded-xl text-sm font-medium border transition-colors ${mode === m ? "bg-accent border-accent text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Difficulty</label>
          <div className="grid grid-cols-3 gap-2">
            {difficulties.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`py-2.5 rounded-xl text-sm font-medium border transition-colors ${difficulty === d ? "bg-accent border-accent text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm text-slate-300 mb-2 block">Answer mode</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setVoiceMode(true)}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border transition-colors ${voiceMode ? "bg-accent border-accent text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}
            >
              <Mic size={16} /> Voice
            </button>
            <button
              type="button"
              onClick={() => setVoiceMode(false)}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium border transition-colors ${!voiceMode ? "bg-accent border-accent text-white" : "border-white/10 text-slate-300 hover:border-white/30"}`}
            >
              <Keyboard size={16} /> Text
            </button>
          </div>
        </div>

        {error && <p className="text-rose-400 text-sm">{error}</p>}

        <button onClick={handleStart} disabled={loading} className="btn-primary">
          {loading ? "Generating questions with AI..." : "Start interview"}
        </button>
      </div>
    </div>
  );
};

export default StartInterview;
