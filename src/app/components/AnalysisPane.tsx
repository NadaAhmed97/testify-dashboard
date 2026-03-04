import { AlertTriangle, AlertCircle, Hourglass, ChevronRight, ChevronLeft } from "lucide-react";

export interface GapFinding {
  id: string;
  type: "conflict" | "duplicate" | "compliance" | "missing" | "warning" | "edge";
  title: string;
  description: string;
  severity: "red" | "yellow";
}

interface AnalysisPaneProps {
  findings: GapFinding[];
  isVisible: boolean;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const severityConfig = {
  red: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.3)", dot: "#ef4444", badge: "rgba(239,68,68,0.15)", badgeText: "#f87171", icon: AlertCircle },
  yellow: { bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.3)", dot: "#f59e0b", badge: "rgba(245,158,11,0.15)", badgeText: "#fbbf24", icon: AlertTriangle },
};

const typeLabels: Record<GapFinding["type"], string> = {
  conflict: "Technical Conflict",
  duplicate: "Missing Edge Case",
  compliance: "Compliance Risk",
  missing: "Missing State",
  warning: "Constraint Warning",
  edge: "Edge Case",
};

function FindingCard({ finding }: { finding: GapFinding }) {
  const config = severityConfig[finding.severity];
  const Icon = config.icon;
  return (
    <div className="rounded-lg p-3 flex flex-col gap-2 transition-all duration-150 cursor-pointer hover:brightness-110"
      style={{ backgroundColor: config.bg, border: `1px solid ${config.border}` }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={11} style={{ color: config.dot, flexShrink: 0 }} />
          <span className="rounded px-2 py-0.5" style={{ backgroundColor: config.badge, color: config.badgeText, fontSize: "11px" }}>
            {typeLabels[finding.type]}
          </span>
        </div>
        <ChevronRight size={12} style={{ color: "#4b5563" }} />
      </div>
      <p style={{ color: "#94a3b8", fontSize: "12px", lineHeight: "1.6" }}>{finding.description}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3 px-4">
      <div className="w-12 h-12 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "rgba(99,102,241,0.06)", border: "1px dashed rgba(99,102,241,0.15)" }}>
        <Hourglass size={18} style={{ color: "#334155" }} />
      </div>
      <p className="text-center" style={{ color: "#334155", fontSize: "12px" }}>Awaiting Analysis...</p>
    </div>
  );
}

export function AnalysisPane({ findings, isVisible, isCollapsed, onToggleCollapse }: AnalysisPaneProps) {
  const redCount = findings.filter((f) => f.severity === "red").length;
  const yellowCount = findings.filter((f) => f.severity === "yellow").length;

  if (isCollapsed) {
    return (
      <div className="flex flex-col items-center border-r flex-shrink-0 h-full"
        style={{ width: "36px", backgroundColor: "#0d1117", borderColor: "#1e2535" }}>
        <button onClick={onToggleCollapse}
          className="flex items-center justify-center w-full py-3 transition-colors"
          style={{ color: "#4b5563" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#ef4444")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4b5563")}>
          <ChevronRight size={14} />
        </button>
        <div className="flex-1 flex items-center justify-center" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: "#334155", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Gap Report</span>
        </div>
        {isVisible && redCount > 0 && (
          <div className="mb-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(239,68,68,0.2)" }}>
            <span style={{ color: "#f87171", fontSize: "9px" }}>{redCount}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full border-r flex-shrink-0"
      style={{ width: "260px", backgroundColor: "#0d1117", borderColor: "#1e2535" }}>
      <div className="px-4 py-3 border-b" style={{ borderColor: "#1e2535" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#ef4444" }} />
            <span style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Clarity Gap Report</span>
          </div>
          <button onClick={onToggleCollapse}
            className="flex items-center justify-center rounded transition-colors"
            style={{ color: "#334155", width: "24px", height: "24px" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#94a3b8")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#334155")}>
            <ChevronLeft size={14} />
          </button>
        </div>
        {isVisible && findings.length > 0 && (
          <div className="flex items-center gap-2 mt-2">
            {redCount > 0 && (
              <span className="flex items-center gap-1 rounded px-2 py-0.5"
                style={{ backgroundColor: "rgba(239,68,68,0.15)", color: "#f87171", fontSize: "11px" }}>
                <AlertCircle size={10} />{redCount} Critical
              </span>
            )}
            {yellowCount > 0 && (
              <span className="flex items-center gap-1 rounded px-2 py-0.5"
                style={{ backgroundColor: "rgba(245,158,11,0.15)", color: "#fbbf24", fontSize: "11px" }}>
                <AlertTriangle size={10} />{yellowCount} Warning
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3">
        {!isVisible || findings.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-3">
            {findings.map((finding) => (
              <FindingCard key={finding.id} finding={finding} />
            ))}
          </div>
        )}
      </div>

      {isVisible && findings.length > 0 && (
        <div className="px-3 py-2 border-t" style={{ borderColor: "#1e2535" }}>
          <p style={{ color: "#334155", fontSize: "11px" }}>
            {findings.length} ambiguities detected — review before finalizing
          </p>
        </div>
      )}
    </div>
  );
}
