import { AlertTriangle, ArrowLeft, Building2, CheckCircle2, IndianRupee, MapPin, Trophy, UserRound, CalendarDays, GraduationCap } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import ConversationModal from "../components/ConversationModal";
import ScoreBar from "../components/ScoreBar";

function initials(name = "") {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function availabilityClass(value) {
  if (value === "open") return "status-badge status-high";
  if (value === "passive") return "status-badge status-medium";
  return "status-badge status-low";
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
      <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gray-600">
        <Icon className="h-4 w-4 text-indigo-300" />
        {label}
      </div>
      <div className="text-sm font-semibold text-gray-100">{value}</div>
    </div>
  );
}

function ScoreBreakdown({ candidate }) {
  const rows = [
    ["Match Score", candidate.match_score, "bg-emerald-400"],
    ["Interest Score", candidate.interest_score, "bg-cyan-400"],
    ["Combined Score", candidate.combined_score, "bg-indigo-400"]
  ];
  return (
    <div className="gradient-border">
      <div className="glass-card p-5">
        <div className="label mb-5">Score Breakdown</div>
        <div className="space-y-5">
          {rows.map(([label, score, color]) => (
            <div key={label}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{label}</span>
                <span className="text-2xl font-black text-white">{score}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.max(score, 4)}%` }} />
              </div>
              <div className="mt-1 text-right text-xs text-gray-600">{score}/100</div>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-indigo-400/20 bg-indigo-500/[0.08] p-4 text-sm font-semibold text-indigo-100">
          {candidate.combined_score} = ({candidate.match_score} x 0.6) + ({candidate.interest_score} x 0.4)
        </div>
      </div>
    </div>
  );
}

export default function CandidateDetail() {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const candidate = state?.candidate || state?.result?.shortlist?.find((item) => item.id === id);

  if (!candidate) {
    return (
      <main className="page-shell">
        <div className="glass-card mx-auto flex min-h-[340px] max-w-xl flex-col items-center justify-center p-10 text-center">
          <UserRound className="mb-4 h-12 w-12 text-indigo-300" />
          <h1 className="text-2xl font-black text-white">Candidate not found</h1>
          <button onClick={() => navigate("/results", { state })} className="btn-primary mt-6">Back to Results</button>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <header className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <button onClick={() => navigate("/results", { state: { result: state?.result } })} className="btn-ghost mb-5">
            <ArrowLeft className="h-4 w-4" />
            Back to Results
          </button>
          <h1 className="text-4xl font-black text-white">{candidate.name}</h1>
          <p className="mt-2 text-base text-gray-400">{candidate.title} at {candidate.current_company}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="glass-card px-4 py-3"><ScoreBar score={candidate.match_score} label="Match" /></div>
          <div className="glass-card px-4 py-3"><ScoreBar score={candidate.interest_score} label="Interest" /></div>
          <div className="glass-card px-4 py-3"><ScoreBar score={candidate.combined_score} label="Combined" large /></div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-lg font-black text-white">
                {initials(candidate.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-black text-white">{candidate.name}</h2>
                  <span className={availabilityClass(candidate.availability)}>{candidate.availability.replace("_", " ")}</span>
                </div>
                <p className="mt-1 text-gray-400">{candidate.title}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-500"><Building2 className="h-4 w-4" />{candidate.current_company}</div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <InfoItem icon={MapPin} label="Location" value={candidate.location} />
              <InfoItem icon={UserRound} label="Experience" value={`${candidate.experience_years} years`} />
              <InfoItem icon={GraduationCap} label="Education" value={candidate.education} />
              <InfoItem icon={CalendarDays} label="Notice Period" value={`${candidate.notice_period_days} days`} />
              <InfoItem icon={IndianRupee} label="CTC" value={`${candidate.current_ctc_lpa} -> ${candidate.expected_ctc_lpa} LPA`} />
              <InfoItem icon={Building2} label="Past Companies" value={candidate.past_companies.join(", ")} />
            </div>

            <div className="mt-6 rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
              <div className="label mb-2">LinkedIn Summary</div>
              <p className="text-sm italic leading-7 text-gray-300">{candidate.linkedin_summary}</p>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="mb-5 text-xl font-black text-white">Skills</h2>
            <div className="mb-5">
              <div className="label mb-3">Matched Skills</div>
              <div className="flex flex-wrap gap-2">
                {(candidate.skills_matched || []).map((skill) => <span key={skill} className="skill-badge skill-badge-matched">{skill}</span>)}
              </div>
            </div>
            <div className="mb-5">
              <div className="label mb-3">Missing Skills</div>
              <div className="flex flex-wrap gap-2">
                {(candidate.skills_missing || []).length ? candidate.skills_missing.map((skill) => <span key={skill} className="skill-badge skill-badge-missing">{skill}</span>) : <span className="text-sm text-gray-500">No critical gaps detected.</span>}
              </div>
            </div>
            <div>
              <div className="label mb-3">All Skills</div>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill) => <span key={skill} className="skill-badge">{skill}</span>)}
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Trophy className="h-5 w-5 text-amber-300" />
              <h2 className="text-xl font-black text-white">Achievements</h2>
            </div>
            <ul className="space-y-3">
              {candidate.achievements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-gray-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <aside className="space-y-6">
          <ScoreBreakdown candidate={candidate} />

          <div className="glass-card p-6">
            <div className="label mb-5">AI Match Analysis</div>
            <div className="space-y-4">
              <div className="border-l-2 border-indigo-400 bg-indigo-500/[0.04] p-4">
                <div className="mb-1 text-sm font-bold text-indigo-200">Experience Fit</div>
                <p className="text-sm italic leading-6 text-gray-300">{candidate.experience_fit}</p>
              </div>
              <div className="border-l-2 border-cyan-400 bg-cyan-500/[0.04] p-4">
                <div className="mb-1 text-sm font-bold text-cyan-200">Domain Fit</div>
                <p className="text-sm italic leading-6 text-gray-300">{candidate.domain_fit}</p>
              </div>
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                <div className="mb-1 text-sm font-bold text-white">Overall Reasoning</div>
                <p className="text-sm leading-7 text-gray-400">{candidate.overall_reasoning}</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="mb-4 text-lg font-black text-white">Positive Signals</h2>
            <div className="space-y-3">
              {(candidate.interest_signals || []).map((signal) => (
                <div key={signal} className="flex gap-3 text-sm text-gray-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                  {signal}
                </div>
              ))}
            </div>
            <h2 className="mb-4 mt-6 text-lg font-black text-white">Red Flags</h2>
            <div className="space-y-3">
              {(candidate.red_flags || []).length ? candidate.red_flags.map((flag) => (
                <div key={flag} className="flex gap-3 text-sm text-gray-300">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />
                  {flag}
                </div>
              )) : <div className="text-sm text-gray-500">No major concerns.</div>}
            </div>
          </div>
        </aside>
      </div>

      <section className="glass-card mt-6 p-6">
        <h2 className="text-xl font-black text-white">Outreach Conversation Simulation</h2>
        <p className="mt-1 text-sm text-gray-500">AI-simulated conversation based on candidate profile, availability, and personality.</p>
        <div className="mt-6 rounded-2xl border border-white/[0.06] bg-[#0A0F1E]/55 p-5">
          <ConversationModal conversation={candidate.conversation} candidateName={candidate.name} />
        </div>
      </section>
    </main>
  );
}
