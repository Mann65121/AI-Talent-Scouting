import { CheckCircle2, Clock3, Loader2, Play, Radar, Sparkles, Target } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import JDInput from "../components/JDInput";
import StepProgress from "../components/StepProgress";

const API_BASE = import.meta.env.VITE_API_URL || "";

const sampleJD = `We are hiring a Senior Backend Engineer to join our growing FinTech team in Bangalore.
Role: Senior Backend Engineer
Experience Required: 5-8 years
Required Skills:

Node.js or Python (5+ years of backend development)
PostgreSQL, Redis (database design and optimization)
AWS (EC2, Lambda, RDS, S3)
RESTful API design and microservices architecture
Strong understanding of system design and scalability

Preferred Skills:

GraphQL
Apache Kafka or RabbitMQ
Docker and Kubernetes
Experience with high-volume transaction systems

Responsibilities:

Design, build, and maintain scalable backend services handling 1M+ daily transactions
Lead a small team of 3-4 engineers and conduct code reviews
Own system reliability, performance, and 99.9% uptime SLA
Collaborate with product managers and frontend engineers
Drive technical architecture decisions for new features

About the Company:
FinFlow Technologies is a Series B FinTech startup based in Bangalore building next-generation payment infrastructure for Indian SMBs. We process INR 500Cr+ monthly.
Location: Bangalore (Hybrid - 3 days/week in office)
Compensation: 25-40 LPA based on experience and fit
Culture: Fast-paced, ownership-driven, engineering-first, data-forward
Team Size: 12 engineers, growing to 25 by end of year`;

const stepNames = ["Parsing JD", "Matching candidates", "Simulating outreach", "Ranking shortlist"];

function LoadingOverlay({ activeStep }) {
  const remaining = Math.max(15, 90 - activeStep * 22);
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0F1E]/92 backdrop-blur-xl">
      <div className="glass-card w-[min(620px,calc(100vw-32px))] p-8 text-center">
        <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-indigo-400/20" />
          <div className="absolute inset-3 rounded-full border border-dashed border-indigo-300/60 radar-orbit" />
          <div className="absolute inset-8 rounded-full bg-indigo-500/12" />
          <Radar className="relative h-10 w-10 text-indigo-200" />
        </div>
        <h2 className="text-2xl font-black text-white">TalentRadar is working...</h2>
        <p className="mt-2 text-sm text-gray-400">Parsing requirements, scoring candidates, and simulating outreach.</p>
        <div className="mt-8 space-y-3 text-left">
          {stepNames.map((step, index) => {
            const done = index < activeStep;
            const running = index === activeStep;
            return (
              <div key={step} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-3">
                  {done ? <CheckCircle2 className="h-5 w-5 text-emerald-300" /> : running ? <span className="h-3 w-3 rounded-full bg-indigo-300 pulse-glow" /> : <span className="h-3 w-3 rounded-full bg-gray-700" />}
                  <span className="font-semibold text-gray-100">{step}</span>
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${done ? "text-emerald-300" : running ? "text-indigo-200" : "text-gray-600"}`}>
                  {done ? "Done" : running ? "Running" : "Pending"}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 transition-all duration-700" style={{ width: `${(activeStep + 1) * 25}%` }} />
        </div>
        <div className="mt-3 text-xs font-semibold text-gray-500">Estimated time remaining: ~{remaining}s</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) return undefined;
    const interval = setInterval(() => {
      setActiveStep((step) => (step >= 3 ? 3 : step + 1));
    }, 18000);
    return () => clearInterval(interval);
  }, [loading]);

  const stats = useMemo(() => [
    ["55", "Profiles scanned"],
    ["15", "AI-matched"],
    ["10", "Shortlisted"],
    ["~75s", "Avg runtime"]
  ], []);

  async function runAgent() {
    setError("");
    if (jd.trim().length < 100) {
      setError("Please paste a complete JD with at least 100 characters.");
      return;
    }
    setLoading(true);
    setActiveStep(0);
    try {
      const response = await fetch(`${API_BASE}/api/pipeline/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jd_text: jd })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Pipeline failed.");
      navigate("/results", { state: { result: data } });
    } catch (err) {
      setError(err.message || "Could not run the AI agent. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="dot-grid">
      {loading && <LoadingOverlay activeStep={activeStep} />}
      <div className="page-shell">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_420px]">
          <section className="min-w-0">
            <div className="mb-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-2 text-sm font-bold text-indigo-100 shadow-glow">
                <Sparkles className="h-4 w-4" />
                AI-Powered Recruitment Agent
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[1.04] tracking-tight text-white md:text-6xl">
                Find the strongest
                <span className="block gradient-text">candidates from a JD</span>
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-7 text-gray-400">
                Paste a job description. The agent parses it, scans 55 profiles, simulates outreach conversations, and returns a ranked shortlist in under 90 seconds.
              </p>
            </div>

            <div className="mb-5">
              <StepProgress activeStep={activeStep} />
            </div>

            <JDInput
              value={jd}
              onChange={setJd}
              onLoadSample={() => setJd(sampleJD)}
              onRun={runAgent}
              loading={loading}
            />
            {error && <div className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200">{error}</div>}
          </section>

          <aside className="space-y-5">
            <div className="glass-card p-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="label">Run Status</div>
                <span className={`status-badge ${loading ? "status-medium" : "status-high"}`}>{loading ? "Running" : "Ready"}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-indigo-400/20" />
                  <div className="absolute inset-2 rounded-full border border-dashed border-indigo-300/50 radar-orbit" />
                  <Target className="relative h-8 w-8 text-indigo-200" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white">Gemini scouting agent</h2>
                  <p className="mt-1 text-sm text-gray-500">{loading ? stepNames[activeStep] : "Ready to process JD"}</p>
                </div>
              </div>
              <div className="mt-5 space-y-2">
                {stepNames.map((step, index) => (
                  <div key={step} className="flex items-center gap-3 text-sm">
                    {index < activeStep ? <CheckCircle2 className="h-4 w-4 text-emerald-300" /> : index === activeStep && loading ? <Loader2 className="h-4 w-4 animate-spin text-indigo-300" /> : <span className="h-4 w-4 rounded-full border border-white/10" />}
                    <span className={index <= activeStep && loading ? "text-gray-100" : "text-gray-600"}>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="label mb-4">Scoring Logic</div>
              {[
                ["Match Score", "Skills • Experience • Domain • Seniority • Availability", "from-emerald-400 to-cyan-400", "60%"],
                ["Interest Score", "Conversation enthusiasm • Candidate constraints", "from-cyan-400 to-indigo-400", "40%"],
                ["Final Rank", "60% match score + 40% interest score", "from-indigo-400 to-violet-400", "100%"]
              ].map(([title, body, gradient, width]) => (
                <div key={title} className="mb-4 border-l-2 border-indigo-400/50 pl-4 last:mb-0">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white">{title}</div>
                    <div className="text-xs font-bold text-gray-500">{width}</div>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className={`h-full rounded-full bg-gradient-to-r ${gradient}`} style={{ width }} />
                  </div>
                  <p className="mt-2 text-xs leading-5 text-gray-500">{body}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-5">
              <div className="grid grid-cols-2 gap-4">
                {stats.map(([value, label]) => (
                  <div key={label} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                    <div className="gradient-text text-2xl font-black">{value}</div>
                    <div className="mt-1 text-xs font-semibold text-gray-500">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card flex items-center gap-4 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-200">
                <Clock3 className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-gray-500">Estimated run time</div>
                <div className="text-2xl font-black text-white">60-90s</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}