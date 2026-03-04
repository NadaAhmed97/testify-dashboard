import { useState, Fragment } from "react";
import {
  Download, ChevronDown, Shield, Zap, Lock, AlertTriangle,
  ChevronRight, ChevronLeft, BookmarkPlus, AlertCircle,
} from "lucide-react";

export interface TestStep { action: string; }

export interface TestCase {
  id: string;
  category: string;
  title: string;
  confidence: number;
  isConflict?: boolean;
  steps?: TestStep[];
  expectedResult?: string;
  hasAmbiguity?: boolean;
  ambiguityNote?: string;
}

interface ResultsPaneProps {
  testCases: TestCase[];
  isVisible: boolean;
  viewFilter: string;
  onViewFilterChange: (val: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onSavePlan: () => void;
}

const categoryConfig: Record<string, { bg: string; text: string; icon: React.ComponentType<{ size?: number }> }> = {
  Functional:   { bg: "rgba(99,102,241,0.15)",  text: "#818cf8", icon: Shield },
  "Edge Case":  { bg: "rgba(245,158,11,0.15)",  text: "#fbbf24", icon: AlertTriangle },
  SECURITY:     { bg: "rgba(239,68,68,0.15)",   text: "#f87171", icon: Lock },
  "[CONFLICT]": { bg: "rgba(239,68,68,0.2)",    text: "#f87171", icon: AlertTriangle },
  Performance:  { bg: "rgba(16,185,129,0.15)",  text: "#34d399", icon: Zap },
  Default:      { bg: "rgba(99,102,241,0.15)",  text: "#818cf8", icon: Shield },
};

const viewOptions = ["All Tests", "Functional Tests", "Edge Cases", "Security Tests", "Performance Tests"];

function ConfidenceRing({ value }: { value: number }) {
  const radius = 12;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / 100) * circumference;
  const color   = value >= 90 ? "#22c55e" : value >= 70 ? "#f59e0b" : "#ef4444";
  const bgColor = value >= 90 ? "rgba(34,197,94,0.15)" : value >= 70 ? "rgba(245,158,11,0.15)" : "rgba(239,68,68,0.15)";
  return (
    <div className="relative flex-shrink-0" style={{ width: "30px", height: "30px" }}>
      <svg width="30" height="30" viewBox="0 0 30 30" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="15" cy="15" r={radius} fill="none" stroke={bgColor} strokeWidth="3" />
        <circle cx="15" cy="15" r={radius} fill="none" stroke={color} strokeWidth="3"
          strokeDasharray={`${progress} ${circumference}`} strokeLinecap="round" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center"
        style={{ fontSize: "8px", color, fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function CategoryBadge({ category }: { category: string }) {
  const config = categoryConfig[category] || categoryConfig.Default;
  const Icon = config.icon;
  return (
    <span className="flex items-center gap-1 rounded px-2 py-0.5 whitespace-nowrap"
      style={{ backgroundColor: config.bg, color: config.text, fontSize: "11px" }}>
      <Icon size={10} />{category}
    </span>
  );
}

function ExpandedRow({ tc }: { tc: TestCase }) {
  return (
    <tr>
      <td colSpan={5} style={{ padding: 0 }}>
        <div className="px-6 py-4 flex flex-col gap-4"
          style={{ backgroundColor: "rgba(99,102,241,0.04)", borderBottom: "1px solid #1e2535" }}>
          {tc.steps && tc.steps.length > 0 && (
            <div className="flex flex-col gap-2">
              <p style={{ color: "#64748b", fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Test Steps</p>
              <ol className="flex flex-col gap-1.5">
                {tc.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex items-center justify-center rounded flex-shrink-0 mt-0.5"
                      style={{ width: "20px", height: "20px", backgroundColor: "rgba(99,102,241,0.15)", color: "#818cf8", fontSize: "11px", fontWeight: 600 }}>
                      {i + 1}
                    </span>
                    <span style={{ color: "#94a3b8", fontSize: "13px", lineHeight: "1.6" }}>{step.action}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {tc.expectedResult && (
            <div className="flex flex-col gap-2">
              <p style={{ color: "#64748b", fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase" }}>Expected Result</p>
              {tc.hasAmbiguity ? (
                <div className="rounded-lg p-3 flex flex-col gap-2"
                  style={{ backgroundColor: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.25)" }}>
                  <div className="flex items-center gap-2">
                    <AlertCircle size={13} style={{ color: "#f59e0b", flexShrink: 0 }} />
                    <span style={{ color: "#fbbf24", fontSize: "11px" }}>Has Ambiguity — Expected output unclear</span>
                  </div>
                  <p style={{ color: "#94a3b8", fontSize: "12px", lineHeight: "1.6" }}>{tc.expectedResult}</p>
                  {tc.ambiguityNote && (
                    <p style={{ color: "#78716c", fontSize: "11px", fontStyle: "italic" }}>Note: {tc.ambiguityNote}</p>
                  )}
                </div>
              ) : (
                <div className="rounded-lg p-3"
                  style={{ backgroundColor: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)" }}>
                  <p style={{ color: "#86efac", fontSize: "12px", lineHeight: "1.6" }}>{tc.expectedResult}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 px-6">
      <div className="flex flex-col gap-2 w-full max-w-md opacity-15 pointer-events-none select-none mb-2">
        {[80, 60, 90, 50, 70].map((w, i) => (
          <div key={i} className="flex items-center gap-3 py-2" style={{ borderBottom: "1px solid #1e2535" }}>
            <div className="rounded h-3" style={{ width: "48px", backgroundColor: "#1e2535" }} />
            <div className="rounded h-3" style={{ width: "72px", backgroundColor: "#1e2535" }} />
            <div className="rounded h-3" style={{ width: `${w}%`, backgroundColor: "#1e2535" }} />
            <div className="w-7 h-7 rounded-full flex-shrink-0" style={{ backgroundColor: "#1e2535" }} />
          </div>
        ))}
      </div>
      <div className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ backgroundColor: "rgba(99,102,241,0.08)", border: "1px dashed rgba(99,102,241,0.2)" }}>
        <Shield size={18} style={{ color: "#334155" }} />
      </div>
      <div className="text-center">
        <p style={{ color: "#4b5563", fontSize: "13px", marginBottom: "4px" }}>Input requirements to generate test cases</p>
        <p style={{ color: "#1e2535", fontSize: "11px" }}>Results will appear here after analysis</p>
      </div>
    </div>
  );
}

export function ResultsPane({ testCases, isVisible, viewFilter, onViewFilterChange, isCollapsed, onToggleCollapse, onSavePlan }: ResultsPaneProps) {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  if (isCollapsed) {
    return (
      <div className="flex flex-col items-center flex-shrink-0 h-full"
        style={{ width: "36px", backgroundColor: "#0d1117" }}>
        <button onClick={onToggleCollapse}
          className="flex items-center justify-center w-full py-3 transition-colors"
          style={{ color: "#4b5563" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#22c55e")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4b5563")}>
          <ChevronRight size={14} />
        </button>
        <div className="flex-1 flex items-center justify-center" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: "#334155", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Test Plan</span>
        </div>
        {isVisible && testCases.length > 0 && (
          <div className="mb-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(99,102,241,0.2)" }}>
            <span style={{ color: "#818cf8", fontSize: "9px" }}>{testCases.length}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full flex-1 min-w-0" style={{ backgroundColor: "#0d1117" }}>
      <div className="px-4 py-3 border-b flex items-center justify-between flex-shrink-0" style={{ borderColor: "#1e2535" }}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#22c55e" }} />
          <span style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Generated Test Plan</span>
          {isVisible && testCases.length > 0 && (
            <span className="rounded-full px-2 py-0.5"
              style={{ backgroundColor: "rgba(99,102,241,0.2)", color: "#818cf8", fontSize: "11px" }}>
              {testCases.length} cases
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isVisible && testCases.length > 0 && (
            <>
              <div className="relative">
                <select value={viewFilter} onChange={(e) => onViewFilterChange(e.target.value)}
                  className="appearance-none rounded pl-3 pr-7 py-1.5 outline-none cursor-pointer"
                  style={{ backgroundColor: "#161b27", border: "1px solid #1e2535", color: "#94a3b8", fontSize: "12px" }}>
                  {viewOptions.map((v) => (<option key={v} value={v} style={{ backgroundColor: "#161b27" }}>View: {v}</option>))}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#4b5563" }} />
              </div>
              <button onClick={onSavePlan}
                className="flex items-center gap-1.5 rounded px-3 py-1.5 transition-all duration-150"
                style={{ backgroundColor: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", color: "#818cf8", fontSize: "12px" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(99,102,241,0.25)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(99,102,241,0.15)"; }}>
                <BookmarkPlus size={12} />Save Plan
              </button>
              <button
                className="flex items-center gap-1.5 rounded px-3 py-1.5 transition-all duration-150"
                style={{ backgroundColor: "#161b27", border: "1px solid #1e2535", color: "#94a3b8", fontSize: "12px" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#6366F1"; (e.currentTarget as HTMLButtonElement).style.color = "#818cf8"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.borderColor = "#1e2535"; (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8"; }}>
                <Download size={12} />Export CSV
              </button>
            </>
          )}
          <button onClick={onToggleCollapse}
            className="flex items-center justify-center rounded transition-colors"
            style={{ color: "#334155", width: "24px", height: "24px" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#94a3b8")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#334155")}>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {!isVisible || testCases.length === 0 ? (
          <EmptyState />
        ) : (
          <table className="w-full" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #1e2535" }}>
                <th className="px-3 py-2 text-left w-4" style={{ backgroundColor: "#0a0e16", position: "sticky", top: 0 }} />
                {["ID", "Category", "Title", "Confidence"].map((col) => (
                  <th key={col} className="px-4 py-2 text-left"
                    style={{ color: "#4b5563", fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", backgroundColor: "#0a0e16", fontWeight: 500, position: "sticky", top: 0 }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {testCases.map((tc, index) => {
                const isExpanded = expandedRows.has(tc.id);
                const rowBg = tc.isConflict ? "rgba(239,68,68,0.07)" : index % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)";
                return (
                  <Fragment key={tc.id}>
                    <tr
                      className="transition-colors duration-100 cursor-pointer"
                      style={{ backgroundColor: isExpanded ? "rgba(99,102,241,0.08)" : rowBg, borderBottom: isExpanded ? "none" : "1px solid #111827" }}
                      onClick={() => toggleRow(tc.id)}
                      onMouseEnter={(e) => { if (!isExpanded) (e.currentTarget as HTMLTableRowElement).style.backgroundColor = "rgba(99,102,241,0.05)"; }}
                      onMouseLeave={(e) => { if (!isExpanded) (e.currentTarget as HTMLTableRowElement).style.backgroundColor = tc.isConflict ? "rgba(239,68,68,0.07)" : rowBg; }}
                    >
                      <td className="px-3 py-3">
                        <span style={{ color: isExpanded ? "#6366F1" : "#334155", transition: "transform 0.15s", display: "inline-block", transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)" }}>
                          <ChevronRight size={13} />
                        </span>
                      </td>
                      <td className="px-4 py-3"><span className="font-mono" style={{ color: "#6366F1", fontSize: "12px" }}>{tc.id}</span></td>
                      <td className="px-4 py-3"><CategoryBadge category={tc.category} /></td>
                      <td className="px-4 py-3" style={{ color: "#cbd5e1", fontSize: "13px" }}>
                        <div className="flex items-center gap-2">
                          {tc.isConflict && <AlertTriangle size={13} style={{ color: "#f87171", flexShrink: 0 }} />}
                          {tc.hasAmbiguity && !tc.isConflict && <AlertCircle size={13} style={{ color: "#f59e0b", flexShrink: 0 }} />}
                          {tc.title}
                        </div>
                      </td>
                      <td className="px-4 py-3"><ConfidenceRing value={tc.confidence} /></td>
                    </tr>
                    {isExpanded && <ExpandedRow tc={tc} />}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
