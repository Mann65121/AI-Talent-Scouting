import { Brain, Layers3, MessageSquare, Trophy } from "lucide-react";

export default function Architecture() {
  return (
    <main className="page-shell">
      <div className="mb-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-2 text-sm font-bold text-indigo-100">
          <Layers3 className="h-4 w-4" />
          System Architecture
        </div>
        <h1 className="text-5xl font-black text-white">TalentRadar Pipeline</h1>
        <p className="mt-4 max-w-3xl text-gray-400">A compact full-stack agent workflow for parsing job descriptions, matching talent, simulating outreach, and ranking candidates.</p>
      </div>

      <div className="glass-card mb-6 p-6">
        <div className="label mb-4">Pipeline Diagram</div>
        <pre className="overflow-x-auto rounded-2xl border border-white/[0.06] bg-[#0A0F1E] p-5 text-sm leading-7 text-cyan-100">{`JD Input
  -> JD Parser (Gemini)
  -> Candidate DB (55 synthetic profiles)
  -> Hard Filter
  -> AI Match Scorer (Gemini, batched)
  -> Conversation Simulator (Gemini, per candidate)
  -> Scorer (weighted formula)
  -> Ranked Shortlist`}</pre>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {[
          [Brain, "Match Score", "Skills 40 + Experience 20 + Domain 20 + Seniority 10 + Availability 10"],
          [MessageSquare, "Interest Score", "Generated from simulated candidate enthusiasm, availability, compensation fit, and constraints."],
          [Trophy, "Combined Score", "Combined = Match x 0.6 + Interest x 0.4"]
        ].map(([Icon, title, body]) => (
          <div key={title} className="glass-card p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-200">
              <Icon className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-black text-white">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">{body}</p>
          </div>
        ))}
      </div>

      <div className="glass-card mt-6 p-6">
        <div className="label mb-4">Tech Stack</div>
        <div className="flex flex-wrap gap-2">
          {["React", "Vite", "TailwindCSS", "Node.js", "Express", "Gemini Flash", "In-memory storage"].map((tech) => (
            <span key={tech} className="skill-badge">{tech}</span>
          ))}
        </div>
      </div>
    </main>
  );
}
