import { useState } from "react";
import { Sparkles, X, FileText, Code2, Layers } from "lucide-react";

export type DemoMode = "both" | "schema-only" | "req-only";

interface DemoOption {
  mode: DemoMode;
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  label: string;
  description: string;
  accent: string;
  accentBg: string;
  accentBorder: string;
}

const OPTIONS: DemoOption[] = [
  {
    mode: "both",
    icon: Layers,
    label: "Business Req + Technical Context",
    description: "Full scenario — user story and SQL schema",
    accent: "#818cf8",
    accentBg: "rgba(99,102,241,0.12)",
    accentBorder: "rgba(99,102,241,0.35)",
  },
  {
    mode: "schema-only",
    icon: Code2,
    label: "Technical Context Only",
    description: "Schema-only — no user story provided",
    accent: "#34d399",
    accentBg: "rgba(16,185,129,0.1)",
    accentBorder: "rgba(16,185,129,0.3)",
  },
  {
    mode: "req-only",
    icon: FileText,
    label: "Business Req Only",
    description: "Story only — no schema context",
    accent: "#fbbf24",
    accentBg: "rgba(245,158,11,0.1)",
    accentBorder: "rgba(245,158,11,0.3)",
  },
];

interface DemoCardProps {
  onLoadDemo: (mode: DemoMode) => void;
}

export function DemoCard({ onLoadDemo }: DemoCardProps) {
  const [open, setOpen] = useState(false);

  const trigger = (mode: DemoMode) => {
    setOpen(false);
    onLoadDemo(mode);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="rounded-2xl flex flex-col overflow-hidden"
          style={{ backgroundColor: "#161b27", border: "1px solid rgba(99,102,241,0.3)", width: "288px", boxShadow: "0 12px 40px rgba(0,0,0,0.6)" }}>
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "#1e2535" }}>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: "rgba(99,102,241,0.2)" }}>
                <Sparkles size={11} style={{ color: "#818cf8" }} />
              </div>
              <span style={{ color: "#e2e8f0", fontSize: "13px" }}>One-Click Demo</span>
            </div>
            <button onClick={() => setOpen(false)}
              className="flex items-center justify-center rounded transition-colors"
              style={{ color: "#4b5563", width: "20px", height: "20px" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#94a3b8")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4b5563")}>
              <X size={13} />
            </button>
          </div>
          <p className="px-4 pt-3 pb-1" style={{ color: "#64748b", fontSize: "11px" }}>Choose a scenario to pre-fill and auto-run:</p>
          <div className="flex flex-col gap-1.5 px-3 py-3">
            {OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <button key={opt.mode} onClick={() => trigger(opt.mode)}
                  className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150"
                  style={{ backgroundColor: opt.accentBg, border: `1px solid ${opt.accentBorder}` }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1.15)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateX(-2px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.filter = "brightness(1)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateX(0)"; }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(0,0,0,0.25)" }}>
                    <Icon size={14} style={{ color: opt.accent }} />
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span style={{ color: opt.accent, fontSize: "12px" }}>{opt.label}</span>
                    <span style={{ color: "#64748b", fontSize: "11px" }}>{opt.description}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <button onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full px-4 py-2.5 transition-all duration-150"
        style={{ background: open ? "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)" : "linear-gradient(135deg, #6366F1 0%, #4f46e5 100%)", color: "white", fontSize: "13px", boxShadow: "0 4px 20px rgba(99,102,241,0.45)" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 28px rgba(99,102,241,0.65)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(99,102,241,0.45)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; }}>
        <Sparkles size={13} />
        One-Click Demo
      </button>
    </div>
  );
}
