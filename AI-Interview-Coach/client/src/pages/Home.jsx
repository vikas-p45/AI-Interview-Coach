import { Link } from "react-router-dom";
import { Mic, FileText, BarChart3, Sparkles } from "lucide-react";
import Waveform from "../components/Waveform.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const features = [
  { icon: FileText, title: "Resume-aware questions", desc: "Upload your resume once. Every interview references your real skills and experience." },
  { icon: Mic, title: "Speak your answers", desc: "Practice out loud with real speech recognition, the way the real interview will feel." },
  { icon: Sparkles, title: "AI-scored feedback", desc: "Get overall, communication, technical, and confidence scores after every session." },
  { icon: BarChart3, title: "Track your growth", desc: "See your weak topics and score trend across every interview you take." },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-6">
      <section className="pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-xs uppercase tracking-widest text-accent font-semibold mb-4">
            Interview prep, out loud
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
            Rehearse the interview
            <br /> before it counts.
          </h1>
          <p className="text-slate-400 text-lg mb-8 max-w-md">
            Upload your resume, pick a role and difficulty, and answer AI-generated
            technical, HR, and resume-based questions by voice or text — then get
            scored like a real interviewer would score you.
          </p>
          <div className="flex gap-4">
            <Link to={user ? "/start-interview" : "/signup"} className="btn-primary">
              {user ? "Start an interview" : "Get started free"}
            </Link>
            <Link to={user ? "/dashboard" : "/login"} className="btn-secondary">
              {user ? "View dashboard" : "Log in"}
            </Link>
          </div>
        </div>

        <div className="card p-8 flex flex-col items-center justify-center gap-6">
          <Waveform />
          <p className="text-slate-400 text-sm text-center">
            "Tell me about a time you handled a difficult technical decision under pressure."
          </p>
          <span className="text-xs text-slate-500">— AI interviewer, Resume-based question</span>
        </div>
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-24">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-6">
            <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center mb-4">
              <Icon size={18} className="text-accent" />
            </div>
            <h3 className="font-display font-semibold mb-2">{title}</h3>
            <p className="text-sm text-slate-400">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
