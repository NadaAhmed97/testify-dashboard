import { useState } from "react";
import { X, BookmarkPlus, Check } from "lucide-react";

interface SavePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  testCaseCount: number;
}

export function SavePlanModal({ isOpen, onClose, onSave, testCaseCount }: SavePlanModalProps) {
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!name.trim()) return;
    onSave(name.trim());
    setSaved(true);
    setTimeout(() => { setSaved(false); setName(""); onClose(); }, 900);
  };

  const handleClose = () => { setName(""); setSaved(false); onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(8,12,20,0.75)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}>
      <div className="rounded-2xl p-6 flex flex-col gap-5"
        style={{ backgroundColor: "#161b27", border: "1px solid rgba(99,102,241,0.3)", width: "400px", boxShadow: "0 24px 64px rgba(0,0,0,0.6)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: "rgba(99,102,241,0.2)" }}>
              <BookmarkPlus size={15} style={{ color: "#818cf8" }} />
            </div>
            <div>
              <p style={{ color: "#e2e8f0", fontSize: "14px" }}>Save Test Plan</p>
              <p style={{ color: "#64748b", fontSize: "11px" }}>{testCaseCount} test cases</p>
            </div>
          </div>
          <button onClick={handleClose}
            className="rounded-lg flex items-center justify-center transition-colors"
            style={{ color: "#4b5563", width: "28px", height: "28px" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#94a3b8")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4b5563")}>
            <X size={15} />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <label style={{ color: "#94a3b8", fontSize: "12px" }}>Plan Name</label>
          <input autoFocus type="text" value={name} onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            placeholder="e.g. Newsletter Signup — Sprint 4"
            className="rounded-lg px-3 py-2.5 outline-none transition-all"
            style={{ backgroundColor: "#0d1117", border: "1px solid #1e2535", color: "#e2e8f0", fontSize: "13px" }}
            onFocus={(e) => { e.target.style.borderColor = "#6366F1"; e.target.style.boxShadow = "0 0 0 1px rgba(99,102,241,0.3)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#1e2535"; e.target.style.boxShadow = "none"; }}
          />
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={handleClose}
            className="rounded-lg px-4 py-2 transition-colors"
            style={{ backgroundColor: "#1e2535", color: "#64748b", fontSize: "13px" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#263045")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1e2535")}>
            Cancel
          </button>
          <button onClick={handleSave} disabled={!name.trim() || saved}
            className="flex items-center gap-2 rounded-lg px-4 py-2 transition-all duration-150"
            style={{ background: saved ? "linear-gradient(135deg, #16a34a 0%, #15803d 100%)" : !name.trim() ? "#1e2535" : "linear-gradient(135deg, #6366F1 0%, #4f46e5 100%)", color: !name.trim() && !saved ? "#4b5563" : "white", fontSize: "13px", cursor: !name.trim() ? "not-allowed" : "pointer", boxShadow: name.trim() && !saved ? "0 4px 12px rgba(99,102,241,0.35)" : "none" }}>
            {saved ? <><Check size={14} />Saved!</> : <><BookmarkPlus size={14} />Save Plan</>}
          </button>
        </div>
      </div>
    </div>
  );
}
