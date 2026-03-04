import { useState } from "react";
import { ClipboardList, ChevronRight, X, Shield, Zap, Lock, AlertTriangle, Calendar } from "lucide-react";
import { TestCase } from "./ResultsPane";

export interface SavedPlan {
  id: string;
  name: string;
  savedAt: Date;
  testCases: TestCase[];
  requirement: string;
}

interface TestPlansTabProps {
  plans: SavedPlan[];
  onDelete: (id: string) => void;
}

const categoryConfig: Record<string, { bg: string; text: string; icon: React.ComponentType<{ size?: number }> }> = {
  Functional:   { bg: "rgba(99,102,241,0.15)", text: "#818cf8", icon: Shield },
  "Edge Case":  { bg: "rgba(245,158,11,0.15)", text: "#fbbf24", icon: AlertTriangle },
  SECURITY:     { bg: "rgba(239,68,68,0.15)",  text: "#f87171", icon: Lock },
  "[CONFLICT]": { bg: "rgba(239,68,68,0.2)",   text: "#f87171", icon: AlertTriangle },
  Performance:  { bg: "rgba(16,185,129,0.15)", text: "#34d399", icon: Zap },
  Default:      { bg: "rgba(99,102,241,0.15)", text: "#818cf8", icon: Shield },
};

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

function PlanDetail({ plan, onClose }: { plan: SavedPlan; onClose: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: "#1e2535" }}>
        <div>
          <p style={{ color: "#e2e8f0", fontSize: "15px" }}>{plan.name}</p>
          <p style={{ color: "#64748b", fontSize: "11px", marginTop: "2px" }}>
            {plan.testCases.length} test cases · Saved {plan.savedAt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </p>
        </div>
        <button onClick={onClose}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors"
          style={{ backgroundColor: "#1e2535", color: "#64748b", fontSize: "12px" }}
          onMouseEnter={(e) => (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8"}
          onMouseLeave={(e) => (e.currentTarget as HTMLButtonElement).style.color = "#64748b"}>
          <ChevronRight size={13} style={{ transform: "rotate(180deg)" }} />
          Back
        </button>
      </div>
      {plan.requirement && (
        <div className="px-6 py-3 border-b" style={{ borderColor: "#1e2535" }}>
          <p style={{ color: "#64748b", fontSize: "11px", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Requirement</p>
          <p style={{ color: "#94a3b8", fontSize: "12px", lineHeight: "1.6" }}>{plan.requirement}</p>
        </div>
      )}
      <div className="flex-1 overflow-auto">
        <table className="w-full" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #1e2535" }}>
              {["ID", "Category", "Title", "Steps", "Confidence"].map((col) => (
                <th key={col} className="px-4 py-2 text-left"
                  style={{ color: "#4b5563", fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", backgroundColor: "#0a0e16", fontWeight: 500, position: "sticky", top: 0 }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {plan.testCases.map((tc, index) => (
              <tr key={tc.id} style={{ backgroundColor: tc.isConflict ? "rgba(239,68,68,0.07)" : index % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)", borderBottom: "1px solid #111827" }}>
                <td className="px-4 py-3"><span className="font-mono" style={{ color: "#6366F1", fontSize: "12px" }}>{tc.id}</span></td>
                <td className="px-4 py-3"><CategoryBadge category={tc.category} /></td>
                <td className="px-4 py-3" style={{ color: "#cbd5e1", fontSize: "13px" }}>{tc.title}</td>
                <td className="px-4 py-3" style={{ color: "#64748b", fontSize: "12px" }}>{tc.steps ? `${tc.steps.length} steps` : "—"}</td>
                <td className="px-4 py-3">
                  <span style={{ color: tc.confidence >= 90 ? "#22c55e" : tc.confidence >= 70 ? "#f59e0b" : "#ef4444", fontSize: "12px", fontWeight: 600 }}>{tc.confidence}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function TestPlansTab({ plans, onDelete }: TestPlansTabProps) {
  const [selectedPlan, setSelectedPlan] = useState<SavedPlan | null>(null);

  if (selectedPlan) {
    return (
      <div className="flex-1 overflow-hidden flex flex-col" style={{ backgroundColor: "#0d1117" }}>
        <PlanDetail plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto px-6 py-6" style={{ backgroundColor: "#0d1117" }}>
      <div className="mb-6">
        <h2 style={{ color: "#e2e8f0", marginBottom: "4px" }}>Test Plans</h2>
        <p style={{ color: "#64748b", fontSize: "13px" }}>
          {plans.length === 0 ? "No saved plans yet" : `${plans.length} saved plan${plans.length !== 1 ? "s" : ""}`}
        </p>
      </div>
      {plans.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20">
          <div className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(99,102,241,0.08)", border: "1px dashed rgba(99,102,241,0.2)" }}>
            <ClipboardList size={26} style={{ color: "#334155" }} />
          </div>
          <div className="text-center">
            <p style={{ color: "#4b5563", fontSize: "14px", marginBottom: "4px" }}>No saved plans yet</p>
            <p style={{ color: "#334155", fontSize: "12px" }}>Generate a test plan and click "Save Plan" to store it here</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 max-w-3xl">
          {plans.map((plan) => {
            const conflictCount = plan.testCases.filter((t) => t.isConflict).length;
            const ambiguityCount = plan.testCases.filter((t) => t.hasAmbiguity).length;
            return (
              <div key={plan.id}
                className="rounded-xl p-4 flex items-center justify-between group transition-all duration-150 cursor-pointer"
                style={{ backgroundColor: "#161b27", border: "1px solid #1e2535" }}
                onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(99,102,241,0.35)"}
                onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.borderColor = "#1e2535"}
                onClick={() => setSelectedPlan(plan)}>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "rgba(99,102,241,0.15)" }}>
                    <ClipboardList size={16} style={{ color: "#818cf8" }} />
                  </div>
                  <div>
                    <p style={{ color: "#e2e8f0", fontSize: "14px", marginBottom: "3px" }}>{plan.name}</p>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1" style={{ color: "#64748b", fontSize: "11px" }}>
                        <Calendar size={10} />
                        {plan.savedAt.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                      <span style={{ color: "#4b5563", fontSize: "11px" }}>{plan.testCases.length} cases</span>
                      {conflictCount > 0 && (
                        <span className="flex items-center gap-1 rounded px-1.5 py-0.5"
                          style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#f87171", fontSize: "10px" }}>
                          <AlertTriangle size={9} />{conflictCount} conflict{conflictCount !== 1 ? "s" : ""}
                        </span>
                      )}
                      {ambiguityCount > 0 && (
                        <span className="flex items-center gap-1 rounded px-1.5 py-0.5"
                          style={{ backgroundColor: "rgba(245,158,11,0.1)", color: "#fbbf24", fontSize: "10px" }}>
                          {ambiguityCount} ambiguous
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#6366F1", fontSize: "12px" }}>
                    View <ChevronRight size={13} />
                  </span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onDelete(plan.id); }}
                    className="rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: "#4b5563", width: "24px", height: "24px" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#ef4444")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4b5563")}>
                    <X size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
