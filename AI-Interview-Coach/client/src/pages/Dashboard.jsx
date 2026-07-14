import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trophy, Target, ListChecks, Plus } from "lucide-react";
import api from "../services/api.js";
import ProgressChart from "../components/ProgressChart.jsx";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/result/dashboard").then(({ data }) => setStats(data));
  }, []);

  if (!stats) return <div className="max-w-5xl mx-auto px-6 py-24 text-center text-slate-400">Loading dashboard...</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-3xl font-semibold">Dashboard</h1>
        <Link to="/start-interview" className="btn-primary flex items-center gap-2">
          <Plus size={16} /> New interview
        </Link>
      </div>

      {stats.totalInterviews === 0 ? (
        <div className="card p-10 text-center">
          <p className="text-slate-400 mb-4">You haven't completed any interviews yet.</p>
          <Link to="/start-interview" className="btn-primary">Start your first interview</Link>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="card p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/15 flex items-center justify-center"><ListChecks size={20} className="text-accent" /></div>
              <div>
                <p className="text-slate-400 text-sm">Total interviews</p>
                <p className="font-display text-2xl font-semibold">{stats.totalInterviews}</p>
              </div>
            </div>
            <div className="card p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent2/15 flex items-center justify-center"><Trophy size={20} className="text-accent2" /></div>
              <div>
                <p className="text-slate-400 text-sm">Best score</p>
                <p className="font-display text-2xl font-semibold">{stats.bestScore}</p>
              </div>
            </div>
            <div className="card p-6 flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-warn/15 flex items-center justify-center"><Target size={20} className="text-warn" /></div>
              <div>
                <p className="text-slate-400 text-sm">Average score</p>
                <p className="font-display text-2xl font-semibold">{stats.averageScore}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <ProgressChart data={stats.progress} />
            </div>
            <div className="card p-5">
              <h3 className="font-display font-semibold mb-4">Weak topics</h3>
              {stats.weakTopics.length === 0 ? (
                <p className="text-slate-400 text-sm">No recurring weak spots yet — nice work.</p>
              ) : (
                <ul className="space-y-2">
                  {stats.weakTopics.map((t) => (
                    <li key={t} className="text-sm bg-white/5 rounded-lg px-3 py-2">{t}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="font-display font-semibold mb-4">Recent interviews</h3>
            <div className="divide-y divide-white/5">
              {stats.recent.map((r) => (
                <Link key={r.id} to={`/result/${r.interviewId}`} className="flex items-center justify-between py-3 hover:bg-white/5 px-2 rounded-lg transition-colors">
                  <div>
                    <p className="text-sm font-medium">{r.role}</p>
                    <p className="text-xs text-slate-500">{new Date(r.date).toLocaleDateString()}</p>
                  </div>
                  <span className="text-sm font-semibold text-accent">{r.overallScore}</span>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
