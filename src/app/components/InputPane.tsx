import { Sparkles, Loader2, FileText, Code2, ChevronLeft, ChevronRight } from "lucide-react";

interface InputPaneProps {
  requirement: string;
  schema: string;
  onRequirementChange: (val: string) => void;
  onSchemaChange: (val: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function InputPane({
  requirement, schema, onRequirementChange, onSchemaChange,
  onGenerate, isGenerating, isCollapsed, onToggleCollapse,
}: InputPaneProps) {
  if (isCollapsed) {
    return (
      <div className="flex flex-col items-center border-r flex-shrink-0 h-full"
        style={{ width: "36px", backgroundColor: "#0d1117", borderColor: "#1e2535" }}>
        <button onClick={onToggleCollapse}
          className="flex items-center justify-center w-full py-3 transition-colors"
          style={{ color: "#4b5563" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#6366F1")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4b5563")}>
          <ChevronRight size={14} />
        </button>
        <div className="flex-1 flex items-center justify-center"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
          <span style={{ color: "#334155", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" }}>Input</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full border-r flex-shrink-0"
      style={{ width: "300px", backgroundColor: "#0d1117", borderColor: "#1e2535" }}>
      <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "#1e2535" }}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#6366F1" }} />
          <span style={{ color: "#94a3b8", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Input</span>
        </div>
        <button onClick={onToggleCollapse}
          className="flex items-center justify-center rounded transition-colors"
          style={{ color: "#334155", width: "24px", height: "24px" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#94a3b8")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#334155")}>
          <ChevronLeft size={14} />
        </button>
      </div>

      <div className="flex flex-col flex-1 overflow-y-auto px-4 py-4 gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <FileText size={14} style={{ color: "#6366F1" }} />
            <label style={{ color: "#e2e8f0", fontSize: "13px" }}>1. Business Requirement</label>
          </div>
          <p style={{ color: "#64748b", fontSize: "11px" }}>User Story / Acceptance Criteria</p>
          <textarea
            value={requirement}
            onChange={(e) => onRequirementChange(e.target.value)}
            placeholder="Enter your raw User Story or requirement document here..."
            className="resize-none rounded-lg p-3 outline-none transition-all duration-150"
            style={{ backgroundColor: "#161b27", border: "1px solid #1e2535", color: "#cbd5e1", fontSize: "13px", height: "160px", lineHeight: "1.6", fontFamily: "inherit" }}
            onFocus={(e) => { e.target.style.borderColor = "#6366F1"; e.target.style.boxShadow = "0 0 0 1px rgba(99,102,241,0.3)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#1e2535"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Code2 size={14} style={{ color: "#10b981" }} />
            <label style={{ color: "#e2e8f0", fontSize: "13px" }}>2. Technical Context</label>
          </div>
          <p style={{ color: "#64748b", fontSize: "11px" }}>Optional: SQL Schema / JSON / ERD</p>
          <textarea
            value={schema}
            onChange={(e) => onSchemaChange(e.target.value)}
            placeholder="Paste SQL, JSON schema, or technical dependencies here..."
            className="resize-none rounded-lg p-3 outline-none transition-all duration-150"
            style={{ backgroundColor: "#0f1923", border: "1px solid #1e2535", color: "#a3e635", fontSize: "12px", height: "140px", lineHeight: "1.6", fontFamily: "'Courier New', Courier, monospace" }}
            onFocus={(e) => { e.target.style.borderColor = "#10b981"; e.target.style.boxShadow = "0 0 0 1px rgba(16,185,129,0.3)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#1e2535"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        <button
          onClick={onGenerate}
          disabled={isGenerating || !requirement.trim()}
          className="w-full flex items-center justify-center gap-2 rounded-lg py-3 transition-all duration-150 mt-auto"
          style={{
            background: isGenerating || !requirement.trim() ? "#1e2535" : "linear-gradient(135deg, #6366F1 0%, #4f46e5 100%)",
            color: isGenerating || !requirement.trim() ? "#4b5563" : "white",
            cursor: isGenerating || !requirement.trim() ? "not-allowed" : "pointer",
            boxShadow: isGenerating || !requirement.trim() ? "none" : "0 4px 15px rgba(99,102,241,0.4)",
            fontSize: "14px",
          }}
        >
          {isGenerating ? (<><Loader2 size={16} className="animate-spin" />Analyzing...</>) : (<><Sparkles size={16} />Generate Test Plan</>)}
        </button>

        <p className="text-center" style={{ color: "#334155", fontSize: "11px" }}>Powered by AI analysis engine</p>
      </div>
    </div>
  );
}
