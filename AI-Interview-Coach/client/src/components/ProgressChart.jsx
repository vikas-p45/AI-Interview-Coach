import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const ProgressChart = ({ data }) => {
  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.date).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
  }));

  return (
    <div className="card p-5">
      <h3 className="font-display font-semibold mb-4">Progress over time</h3>
      {formatted.length === 0 ? (
        <p className="text-slate-400 text-sm">Complete interviews to see your progress chart here.</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={formatted}>
            <CartesianGrid stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: "#121826", border: "1px solid #ffffff20", borderRadius: 12 }} />
            <Line type="monotone" dataKey="overallScore" stroke="#7C5CFC" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ProgressChart;
