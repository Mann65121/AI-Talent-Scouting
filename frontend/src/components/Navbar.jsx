import { BarChart3, Database, Layers3, Target, Zap } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

function statIcon(label) {
  if (label === "Profiles") return <Database className="h-3.5 w-3.5 text-cyan-300" />;
  if (label === "Ranking") return <BarChart3 className="h-3.5 w-3.5 text-violet-300" />;
  return <Zap className="h-3.5 w-3.5 text-indigo-300" />;
}

export default function Navbar() {
  const navClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
      isActive ? "bg-indigo-500/12 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
    }`;

  const stats = [
    ["Profiles", "55"],
    ["Ranking", "60/40"],
    ["Gemini", "Flash"]
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0A0F1E]/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-[min(1480px,calc(100vw-48px))] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10">
            <Target className="h-5 w-5 text-indigo-300" />
          </div>
          <div>
            <div className="gradient-text text-xl font-black tracking-tight">TalentRadar</div>
            <div className="hidden text-[11px] font-semibold uppercase tracking-wider text-gray-500 sm:block">Recruiter Intelligence</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.025] p-1 md:flex">
          <NavLink to="/" className={navClass}>Dashboard</NavLink>
          <NavLink to="/results" className={navClass}>Candidates</NavLink>
          <NavLink to="/architecture" className={navClass}>
            <span className="inline-flex items-center gap-2"><Layers3 className="h-4 w-4" />Architecture</span>
          </NavLink>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {stats.map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/[0.08] bg-[#161D2F]/80 px-3 py-2">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                {statIcon(label)}
                {label}
              </div>
              <div className="mt-0.5 text-sm font-black text-white">{value}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
