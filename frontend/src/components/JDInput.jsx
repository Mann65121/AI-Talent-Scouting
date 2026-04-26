import { FileText, Play, Sparkles } from "lucide-react";

export default function JDInput({ value, onChange, onLoadSample, onRun, loading = false, minLength = 100 }) {
  const valid = value.trim().length >= minLength;

  return (
    <div className="gradient-border">
      <div className="glass-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/12 text-indigo-200">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Job Description</div>
              <div className="text-xs text-gray-500">Role title, skills, experience, location, compensation</div>
            </div>
          </div>
          <div className="text-xs font-semibold text-gray-500">{value.length.toLocaleString()} characters</div>
        </div>

        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={`Paste your Job Description here...\n\nTip: Include role title, required skills, experience range, and location for best results.`}
          className="min-h-[340px] w-full resize-y bg-transparent px-5 py-5 text-sm leading-7 text-gray-100 outline-none placeholder:text-gray-600 focus:ring-0"
        />

        <div className="flex flex-col gap-3 border-t border-white/[0.06] px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div className={`text-sm font-semibold ${valid ? "text-emerald-300" : "text-amber-300"}`}>
            {valid ? "Ready to run" : `Minimum ${minLength} characters required`}
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={onLoadSample} className="btn-ghost">
              <Sparkles className="h-4 w-4" />
              Load Sample JD
            </button>
            <button type="button" onClick={onRun} disabled={!valid || loading} className="btn-primary">
              <Play className="h-4 w-4" />
              {loading ? "Running Agent" : "Run Agent"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
