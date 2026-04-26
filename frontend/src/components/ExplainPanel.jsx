import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function ExplainPanel({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="glass-card overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="text-sm font-bold text-white">{title}</span>
        <ChevronDown className={`h-4 w-4 text-gray-500 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="border-l-2 border-indigo-400 bg-indigo-500/[0.04] px-5 py-4 text-sm leading-7 text-gray-300">{children}</div>}
    </div>
  );
}
