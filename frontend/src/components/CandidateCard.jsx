import ScoreBar from "./ScoreBar";

export default function CandidateCard({ candidate }) {
  return (
    <div className="glass-card p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-glow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-bold text-white">{candidate.name}</h3>
          <p className="mt-1 text-sm text-gray-400">{candidate.title}</p>
          <p className="text-xs text-gray-500">{candidate.current_company}</p>
        </div>
        <ScoreBar score={candidate.combined_score} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {candidate.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="skill-badge">{skill}</span>
        ))}
      </div>
    </div>
  );
}
