// Signature decorative element: an audio waveform used on the Home hero and while listening
const bars = Array.from({ length: 24 });

const Waveform = ({ active = true }) => (
  <div className="flex items-end gap-1 h-16">
    {bars.map((_, i) => (
      <span
        key={i}
        className={`w-1.5 rounded-full bg-gradient-to-t from-accent to-accent2 ${active ? "animate-wave" : ""}`}
        style={{
          height: `${20 + Math.abs(Math.sin(i)) * 40}px`,
          animationDelay: `${i * 0.05}s`,
          opacity: active ? 1 : 0.3,
        }}
      />
    ))}
  </div>
);

export default Waveform;
