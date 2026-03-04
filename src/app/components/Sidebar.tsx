import { Shield, BarChart2, ClipboardList, Plus } from "lucide-react";

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
  onNewTestPlan: () => void;
}

const navItems = [
  { id: "analyze", icon: BarChart2, label: "Analyze" },
  { id: "testplans", icon: ClipboardList, label: "Test Plans" },
];

export function Sidebar({ activeView, onViewChange, onNewTestPlan }: SidebarProps) {
  return (
    <div
      className="flex flex-col items-center py-4 gap-2 border-r flex-shrink-0"
      style={{ width: "64px", backgroundColor: "#0d1117", borderColor: "#1e2535", height: "100%" }}
    >
      <div className="mb-4 flex flex-col items-center">
        <div className="flex items-center justify-center rounded-lg"
          style={{ width: "40px", height: "40px", background: "linear-gradient(135deg, #6366F1 0%, #4f46e5 100%)" }}>
          <Shield className="text-white" size={20} fill="white" />
        </div>
      </div>

      <div className="w-8 mb-2" style={{ height: "1px", backgroundColor: "#1e2535" }} />

      <div className="flex flex-col items-center gap-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className="flex items-center justify-center rounded-lg transition-all duration-150 relative group"
              style={{
                width: "40px", height: "40px",
                backgroundColor: isActive ? "rgba(99,102,241,0.2)" : "transparent",
                color: isActive ? "#6366F1" : "#4b5563",
              }}
            >
              <Icon size={18} />
              <span className="absolute left-full ml-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50"
                style={{ backgroundColor: "#1e2535", color: "#e2e8f0" }}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute left-0 rounded-r"
                  style={{ width: "3px", height: "20px", backgroundColor: "#6366F1" }} />
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={onNewTestPlan}
        className="flex items-center justify-center rounded-lg transition-all duration-150 group relative"
        style={{ width: "40px", height: "40px", backgroundColor: "#6366F1", color: "white" }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#4f46e5")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "#6366F1")}
      >
        <Plus size={18} />
        <span className="absolute left-full ml-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50"
          style={{ backgroundColor: "#1e2535", color: "#e2e8f0" }}>
          New Test Plan
        </span>
      </button>
    </div>
  );
}
