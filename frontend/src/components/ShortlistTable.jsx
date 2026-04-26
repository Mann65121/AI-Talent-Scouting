import { ArrowRight, ArrowUpDown } from "lucide-react";
import { useMemo, useState } from "react";
import ScoreBar from "./ScoreBar";

function initials(name = "") {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function statusClass(level) {
  if (level === "High") return "status-badge status-high";
  if (level === "Medium") return "status-badge status-medium";
  if (level === "Low") return "status-badge status-low";
  return "status-badge status-neutral";
}

function rankClass(rank) {
  if (rank === 1) return "border-l-[#F59E0B] bg-amber-500/[0.035] text-amber-300";
  if (rank === 2) return "border-l-gray-400 bg-gray-400/[0.025] text-gray-300";
  if (rank === 3) return "border-l-[#CD7C2F] bg-orange-500/[0.025] text-orange-300";
  return "border-l-transparent text-gray-600";
}

export default function ShortlistTable({ candidates = [], onView }) {
  const [sort, setSort] = useState({ key: "combined_score", dir: "desc" });
  const sorted = useMemo(() => {
    return [...candidates].sort((a, b) => {
      const left = a[sort.key];
      const right = b[sort.key];
      if (typeof left === "number" && typeof right === "number") return sort.dir === "asc" ? left - right : right - left;
      return sort.dir === "asc" ? String(left).localeCompare(String(right)) : String(right).localeCompare(String(left));
    });
  }, [candidates, sort]);

  const setSortKey = (key) => {
    setSort((current) => ({ key, dir: current.key === key && current.dir === "desc" ? "asc" : "desc" }));
  };

  const headers = [
    ["name", "Candidate"],
    ["current_company", "Role & Company"],
    ["match_score", "Match"],
    ["interest_score", "Interest"],
    ["combined_score", "Combined"],
    ["interest_level", "Status"]
  ];

  if (!sorted.length) {
    return (
      <div className="glass-card flex min-h-[260px] flex-col items-center justify-center p-10 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-200">
          <ArrowUpDown className="h-7 w-7" />
        </div>
        <h3 className="text-lg font-bold text-white">No candidates match this filter</h3>
        <p className="mt-2 max-w-sm text-sm text-gray-500">Try another interest level or run the agent with a broader job description.</p>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="grid grid-cols-[90px_1.25fr_1.2fr_120px_120px_140px_140px_110px] items-center border-b border-white/[0.06] px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-gray-500">
        <div>Rank</div>
        {headers.map(([key, label]) => (
          <button key={key} type="button" onClick={() => setSortKey(key)} className="flex items-center gap-2 text-left transition hover:text-gray-200">
            {label}
            <ArrowUpDown className="h-3.5 w-3.5" />
          </button>
        ))}
        <div>Action</div>
      </div>

      <div>
        {sorted.map((candidate, index) => {
          const rank = index + 1;
          return (
            <div key={candidate.id} className={`table-row grid grid-cols-[90px_1.25fr_1.2fr_120px_120px_140px_140px_110px] items-center border-l-4 px-4 py-4 ${rankClass(rank)}`}>
              <div className="text-2xl font-black">#{rank}</div>
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-sm font-black text-white">
                  {initials(candidate.name)}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-bold text-white">{candidate.name}</div>
                  <div className="truncate text-xs text-gray-500">{candidate.title}</div>
                </div>
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-gray-200">{candidate.title}</div>
                <div className="truncate text-xs text-gray-500">{candidate.current_company}</div>
              </div>
              <ScoreBar score={candidate.match_score} />
              <ScoreBar score={candidate.interest_score} />
              <ScoreBar score={candidate.combined_score} large />
              <div><span className={statusClass(candidate.interest_level)}>{candidate.interest_level}</span></div>
              <button
                type="button"
                onClick={() => onView(candidate)}
                className="inline-flex items-center gap-1 text-sm font-bold text-indigo-300 transition hover:text-cyan-200"
              >
                View <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
