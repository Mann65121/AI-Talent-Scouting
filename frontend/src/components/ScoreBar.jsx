function scoreTone(score) {
  if (score >= 75) return { text: "score-high", bar: "bg-emerald-400" };
  if (score >= 50) return { text: "score-medium", bar: "bg-amber-400" };
  return { text: "score-low", bar: "bg-red-400" };
}

export default function ScoreBar({ score = 0, label, large = false }) {
  const value = Math.max(0, Math.min(100, Number(score) || 0));
  const tone = scoreTone(value);

  return (
    <div className={`score-reveal ${large ? "min-w-[120px]" : "min-w-[92px]"}`}>
      <div className="mb-1.5 flex items-end justify-between gap-3">
        {label && <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">{label}</span>}
        <span className={`${tone.text} ${large ? "text-3xl" : "text-xl"} font-black leading-none`}>{value}</span>
      </div>
      <div className="h-[3px] overflow-hidden rounded-full bg-white/10">
        <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${Math.max(value, 4)}%` }} />
      </div>
    </div>
  );
}
