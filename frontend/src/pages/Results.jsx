import { ArrowLeft, BriefcaseBusiness, CheckCircle2, Clock3, Download, Filter, Trophy, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ShortlistTable from "../components/ShortlistTable";

function exportCSV(candidates) {
  const headers = ["Rank", "Name", "Title", "Company", "Match Score", "Interest Score", "Combined Score", "Interest Level"];
  const rows = candidates.map((candidate, index) => [
    index + 1,
    candidate.name,
    candidate.title,
    candidate.current_company,
    candidate.match_score,
    candidate.interest_score,
    candidate.combined_score,
    candidate.interest_level
  ]);
  const csv = [headers, ...rows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "talent-radar-shortlist.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const result = state?.result;
  const [filter, setFilter] = useState("All");
  const [sortKey, setSortKey] = useState("combined_score");

  const filtered = useMemo(() => {
    if (!result?.shortlist) return [];
    const list = filter === "All" ? result.shortlist : result.shortlist.filter((candidate) => candidate.interest_level === filter);
    return [...list].sort((a, b) => (b[sortKey] || 0) - (a[sortKey] || 0));
  }, [filter, result, sortKey]);

  if (!result) {
    return (
      <main className="page-shell">
        <div className="glass-card mx-auto flex min-h-[360px] max-w-xl flex-col items-center justify-center p-10 text-center">
          <Trophy className="mb-4 h-12 w-12 text-indigo-300" />
          <h1 className="text-2xl font-black text-white">No results loaded</h1>
          <p className="mt-2 text-sm text-gray-500">Run the scouting agent from the dashboard to generate a shortlist.</p>
          <button onClick={() => navigate("/")} className="btn-primary mt-6">Back to Dashboard</button>
        </div>
      </main>
    );
  }

  const jd = result.parsed_jd;
  const levels = ["All", "High", "Medium", "Low", "Not Interested"];
  const stats = [
    [Users, result.total_candidates_scanned, "Scanned"],
    [CheckCircle2, result.total_matched, "Matched"],
    [Trophy, result.shortlist.length, "Shortlisted"],
    [Clock3, `${result.processing_time_seconds}s`, "Runtime"]
  ];

  return (
    <main className="page-shell">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <button onClick={() => navigate("/")} className="btn-ghost mb-5">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-black text-white">Ranked Shortlist</h1>
          <p className="mt-2 text-sm text-gray-500">Showing explainable candidate fit, engagement, and combined ranking.</p>
        </div>
        <button onClick={() => exportCSV(filtered)} className="btn-ghost">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      <div className="mb-5 grid gap-4 md:grid-cols-4">
        {stats.map(([Icon, value, label]) => (
          <div key={label} className="glass-card p-5">
            <div className="flex items-center justify-between">
              <Icon className="h-5 w-5 text-indigo-300" />
              <div className="label">{label}</div>
            </div>
            <div className="gradient-text mt-4 text-3xl font-black">{value}</div>
          </div>
        ))}
      </div>

      <div className="glass-card mb-5 overflow-hidden">
        <div className="border-l-4 border-indigo-400 p-5">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="label">Parsed Job Description</div>
            <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-200">{jd.role_title}</span>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 className="text-2xl font-black text-white">{jd.role_title}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="skill-badge">{jd.seniority}</span>
                <span className="skill-badge">{jd.domain}</span>
                <span className="skill-badge">{jd.experience_min}-{jd.experience_max} years</span>
              </div>
              <div className="mt-5 text-sm text-gray-500">
                {jd.location || "Location not specified"} {jd.compensation_min_lpa ? `• ${jd.compensation_min_lpa}-${jd.compensation_max_lpa} LPA` : ""}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">Required Skills</div>
              <div className="mb-4 flex flex-wrap gap-2">
                {(jd.required_skills || []).map((skill) => <span key={skill} className="skill-badge">{skill}</span>)}
              </div>
              {!!jd.preferred_skills?.length && (
                <>
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-600">Preferred Skills</div>
                  <div className="flex flex-wrap gap-2 opacity-75">
                    {jd.preferred_skills.map((skill) => <span key={skill} className="skill-badge">{skill}</span>)}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card mb-5 flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-semibold text-gray-300">Showing {filtered.length} candidates</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 ${filter === level ? "bg-indigo-500 text-white shadow-glow" : "bg-white/[0.04] text-gray-400 hover:bg-white/[0.08] hover:text-white"}`}
            >
              {level}
            </button>
          ))}
          <select
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value)}
            className="rounded-xl border border-white/[0.08] bg-[#111827] px-4 py-2 text-sm font-semibold text-gray-200 outline-none transition focus:border-indigo-400"
          >
            <option value="combined_score">Combined Score</option>
            <option value="match_score">Match Score</option>
            <option value="interest_score">Interest Score</option>
          </select>
        </div>
      </div>

      <ShortlistTable
        candidates={filtered}
        onView={(candidate) => navigate(`/candidate/${candidate.id}`, { state: { candidate, result } })}
      />
    </main>
  );
}
