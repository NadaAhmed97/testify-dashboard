import { useEffect, useState } from "react";

interface LoadingOverlayProps { isVisible: boolean; }

const STEPS = [
  "Tokenizing user story...",
  "Extracting entities & constraints...",
  "Mapping schema dependencies...",
  "Detecting logic conflicts...",
  "Generating test cases...",
];

export function LoadingOverlay({ isVisible }: LoadingOverlayProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    if (isVisible) {
      setStepIndex(0);
      const fadeIn = setTimeout(() => setOpacity(1), 10);
      return () => clearTimeout(fadeIn);
    } else {
      setOpacity(0);
    }
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 380);
    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible && opacity === 0) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-40"
      style={{ backgroundColor: "rgba(8, 12, 20, 0.82)", backdropFilter: "blur(6px)", opacity, transition: "opacity 0.25s ease", pointerEvents: isVisible ? "auto" : "none" }}>
      <div className="flex flex-col items-center gap-6 px-10 py-8 rounded-2xl"
        style={{ backgroundColor: "rgba(13, 17, 23, 0.95)", border: "1px solid rgba(99, 102, 241, 0.25)", boxShadow: "0 0 60px rgba(99,102,241,0.15), 0 24px 64px rgba(0,0,0,0.6)", minWidth: "320px" }}>
        <div className="relative flex items-center justify-center" style={{ width: "64px", height: "64px" }}>
          <div className="absolute inset-0 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)", animation: "pulse 2s ease-in-out infinite" }} />
          <svg width="64" height="64" viewBox="0 0 64 64" className="absolute inset-0" style={{ animation: "spin 0.9s linear infinite" }}>
            <defs>
              <linearGradient id="spinnerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="1" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(99,102,241,0.12)" strokeWidth="3" />
            <circle cx="32" cy="32" r="26" fill="none" stroke="url(#spinnerGradient)" strokeWidth="3" strokeLinecap="round" strokeDasharray="60 104" />
          </svg>
          <div className="absolute w-2 h-2 rounded-full"
            style={{ backgroundColor: "#6366F1", boxShadow: "0 0 8px 3px rgba(99,102,241,0.6)", animation: "pulse 1.2s ease-in-out infinite" }} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <p style={{ color: "#e2e8f0", fontSize: "15px", letterSpacing: "-0.01em" }}>Extracting Entities &amp; Analyzing Logic...</p>
          <p key={stepIndex} style={{ color: "#6366F1", fontSize: "12px", animation: "fadeInUp 0.3s ease" }}>{STEPS[stepIndex]}</p>
        </div>
        <div className="flex items-center gap-2">
          {STEPS.map((_, i) => (
            <div key={i} className="rounded-full transition-all duration-300"
              style={{ width: i === stepIndex ? "20px" : "6px", height: "6px", backgroundColor: i <= stepIndex ? "#6366F1" : "#1e2535", boxShadow: i === stepIndex ? "0 0 8px rgba(99,102,241,0.5)" : "none" }} />
          ))}
        </div>
      </div>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.05); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
