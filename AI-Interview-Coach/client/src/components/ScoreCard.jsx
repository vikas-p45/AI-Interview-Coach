const colorFor = (score) => {
  if (score >= 75) return "text-accent2";
  if (score >= 50) return "text-warn";
  return "text-rose-400";
};

const ScoreCard = ({ label, score }) => (
  <div className="card p-5 flex flex-col gap-2">
    <span className="text-sm text-slate-400">{label}</span>
    <span className={`text-3xl font-display font-semibold ${colorFor(score)}`}>{score}</span>
    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${score >= 75 ? "bg-accent2" : score >= 50 ? "bg-warn" : "bg-rose-400"}`} style={{ width: `${score}%` }} />
    </div>
  </div>
);

export default ScoreCard;
