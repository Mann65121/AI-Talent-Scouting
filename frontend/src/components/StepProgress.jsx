import { BarChart3, CheckCircle2, MessageSquare, Search, Target } from "lucide-react";

const icons = [Search, Target, MessageSquare, BarChart3];

export default function StepProgress({ activeStep = 0 }) {
  const steps = ["Parse JD", "Match Candidates", "Simulate Outreach", "Rank & Score"];

  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
      {steps.map((step, index) => {
        const Icon = icons[index];
        const completed = index < activeStep;
        const active = index === activeStep;
        return (
          <div key={step} className="contents">
            <div className={`glass-card flex min-h-[78px] items-center gap-3 p-4 transition-all duration-200 ${active ? "pulse-glow border-indigo-400/40" : ""}`}>
              <div className={`flex h-9 w-9 items-center justify-center rounded-full ${completed ? "bg-emerald-400/15 text-emerald-300" : active ? "bg-indigo-400/15 text-indigo-200" : "bg-white/5 text-gray-500"}`}>
                {completed ? <CheckCircle2 className="h-5 w-5 step-complete" /> : <Icon className="h-5 w-5" />}
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Step {index + 1}</div>
                <div className="text-sm font-bold text-gray-100">{step}</div>
              </div>
              {active && <span className="ml-auto h-2 w-2 rounded-full bg-indigo-300 shadow-[0_0_16px_rgba(99,102,241,0.9)]" />}
            </div>
            {index < steps.length - 1 && <div className="hidden items-center justify-center text-lg text-gray-700 lg:flex">{"->"}</div>}
          </div>
        );
      })}
    </div>
  );
}
