import { DemoCard } from "./components/DemoCard";
import type { DemoMode } from "./components/DemoCard";
import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { InputPane } from "./components/InputPane";
import { AnalysisPane, GapFinding } from "./components/AnalysisPane";
import { ResultsPane, TestCase } from "./components/ResultsPane";
import { LoadingOverlay } from "./components/LoadingOverlay";
import { SavePlanModal } from "./components/SavePlanModal";
import { TestPlansTab, SavedPlan } from "./components/TestPlansTab";

// ─── Demo Data ────────────────────────────────────────────────────────────────

const DEMO_REQUIREMENT =
  "As a visitor, I want to sign up for the weekly newsletter by entering my email address so I can stay updated.";

const DEMO_SCHEMA = `CREATE TABLE newsletter_subs (
  id INT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  marketing_consent BOOLEAN NOT NULL,
  user_region VARCHAR(50) NOT NULL
);`;

const DEMO_FINDINGS: GapFinding[] = [
  {
    id: "gap-1",
    type: "conflict",
    title: "Technical Conflict",
    description:
      "Technical Conflict: DB Schema requires [marketing_consent] and [user_region] but the User Story only provides [email]. API will fail.",
    severity: "red",
  },
  {
    id: "gap-2",
    type: "duplicate",
    title: "Missing Edge Case",
    description:
      "Missing Edge Case: No error handling defined for duplicate email submissions.",
    severity: "yellow",
  },
  {
    id: "gap-3",
    type: "compliance",
    title: "Compliance Risk",
    description:
      "Compliance Risk: GDPR requires explicit opt-in UI for the marketing_consent field.",
    severity: "red",
  },
];

const DEMO_TEST_CASES: TestCase[] = [
  {
    id: "TC-001",
    category: "Functional",
    title: "Submit form with valid email address",
    confidence: 95,
    steps: [
      { action: "Navigate to the newsletter subscription page." },
      { action: "Locate the email input field on the page." },
      { action: 'Enter a valid email address, e.g. "user@example.com".' },
      { action: 'Click the "Subscribe" button.' },
      { action: "Observe the UI response and check the database for a new record." },
    ],
    expectedResult:
      "A success confirmation message is displayed. A new record is inserted into the newsletter_subs table with the provided email.",
    hasAmbiguity: false,
  },
  {
    id: "TC-002",
    category: "Edge Case",
    title: "Submit form with invalid email format",
    confidence: 85,
    steps: [
      { action: "Navigate to the newsletter subscription page." },
      { action: "Locate the email input field." },
      { action: 'Enter an invalid email format, e.g. "notanemail" or "user@".' },
      { action: 'Click the "Subscribe" button.' },
      { action: "Observe validation feedback." },
    ],
    expectedResult:
      "A validation error message is displayed inline. The form is not submitted and no database record is created.",
    hasAmbiguity: false,
  },
  {
    id: "TC-003",
    category: "SECURITY",
    title: "XSS / SQL Injection attempt in email field",
    confidence: 90,
    steps: [
      { action: "Navigate to the newsletter subscription page." },
      { action: "Enter a malicious payload in the email field." },
      { action: "Also test XSS payload: <script>alert(1)</script>" },
      { action: 'Click the "Subscribe" button.' },
      { action: "Inspect server logs and verify the database is unaffected." },
    ],
    expectedResult:
      "All input is sanitized. The malicious payload is rejected or escaped. The database remains unaffected.",
    hasAmbiguity: false,
  },
  {
    id: "TC-004",
    category: "[CONFLICT]",
    title: "Technical Conflict: Missing Required DB Fields (marketing_consent, user_region)",
    confidence: 60,
    isConflict: true,
    steps: [
      { action: "Submit the newsletter form with only an email address." },
      { action: "Capture the outgoing API request payload via browser DevTools or a proxy." },
      { action: "Inspect whether marketing_consent and user_region are included in the payload." },
      { action: "Attempt a direct database insertion using only the email field." },
    ],
    expectedResult:
      "The User Story only defines [email]. The DB schema marks [marketing_consent] and [user_region] as NOT NULL. The API call will fail with a constraint violation.",
    hasAmbiguity: true,
    ambiguityNote:
      "Clarification required: Where does marketing_consent come from? Is there a default for user_region?",
  },
  {
    id: "TC-005",
    category: "Performance",
    title: "Newsletter subscription response time under load",
    confidence: 80,
    steps: [
      { action: "Set up a load testing tool (e.g. k6 or Apache JMeter)." },
      { action: "Simulate 100 concurrent users submitting the newsletter subscription form." },
      { action: "Measure average response time, 95th percentile, and error rate." },
      { action: "Monitor server CPU and memory during the test run." },
    ],
    expectedResult:
      "No performance SLA or acceptable response time threshold is defined in the User Story. A pass/fail criteria cannot be determined without explicit non-functional requirements.",
    hasAmbiguity: true,
    ambiguityNote:
      "No SLA, latency budget, or throughput target is specified in the requirement. Cannot define pass/fail without this information.",
  },
];

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeView, setActiveView]   = useState<"analyze" | "testplans">("analyze");
  const [requirement, setRequirement] = useState("");
  const [schema, setSchema]           = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasResults, setHasResults]   = useState(false);
  const [findings, setFindings]       = useState<GapFinding[]>([]);
  const [testCases, setTestCases]     = useState<TestCase[]>([]);
  const [viewFilter, setViewFilter]   = useState("All Tests");

  const [inputCollapsed,    setInputCollapsed]    = useState(false);
  const [analysisCollapsed, setAnalysisCollapsed] = useState(false);
  const [resultsCollapsed,  setResultsCollapsed]  = useState(false);

  const [showSaveModal, setShowSaveModal] = useState(false);
  const [savedPlans, setSavedPlans]       = useState<SavedPlan[]>([]);

  const handleGenerate = async () => {
    if (!requirement.trim()) return;
    setIsGenerating(true);
    setHasResults(false);
    await delay(2200);
    setFindings(DEMO_FINDINGS);
    setTestCases(DEMO_TEST_CASES);
    setHasResults(true);
    setIsGenerating(false);
  };

  const handleLoadDemo = async (mode: DemoMode) => {
    setRequirement(mode !== "schema-only" ? DEMO_REQUIREMENT : "");
    setSchema(mode !== "req-only" ? DEMO_SCHEMA : "");
    setHasResults(false);
    await delay(60);
    setIsGenerating(true);
    await delay(2400);
    if (mode === "schema-only") {
      setFindings([DEMO_FINDINGS[0]]);
      setTestCases(DEMO_TEST_CASES.slice(0, 2));
    } else if (mode === "req-only") {
      setFindings([DEMO_FINDINGS[1]]);
      setTestCases([DEMO_TEST_CASES[0], DEMO_TEST_CASES[1], DEMO_TEST_CASES[2]]);
    } else {
      setFindings(DEMO_FINDINGS);
      setTestCases(DEMO_TEST_CASES);
    }
    setHasResults(true);
    setIsGenerating(false);
  };

  const handleNewTestPlan = () => {
    setRequirement("");
    setSchema("");
    setFindings([]);
    setTestCases([]);
    setHasResults(false);
    setActiveView("analyze");
  };

  const handleSavePlan = (name: string) => {
    const plan: SavedPlan = {
      id: Date.now().toString(),
      name,
      savedAt: new Date(),
      testCases,
      requirement,
    };
    setSavedPlans((prev) => [plan, ...prev]);
  };

  const handleDeletePlan = (id: string) => {
    setSavedPlans((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div
      className="flex h-screen w-screen overflow-hidden"
      style={{ backgroundColor: "#080c14", fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <Sidebar
        activeView={activeView}
        onViewChange={(v) => setActiveView(v as "analyze" | "testplans")}
        onNewTestPlan={handleNewTestPlan}
      />

      <div className="flex flex-col flex-1 min-w-0 h-full relative">
        <header
          className="flex items-center justify-between px-5 border-b flex-shrink-0"
          style={{ height: "48px", backgroundColor: "#0d1117", borderColor: "#1e2535", position: "relative", zIndex: 10 }}
        >
          <div className="flex items-center gap-3">
            <span style={{ color: "#e2e8f0", fontSize: "15px", letterSpacing: "-0.01em" }}>
              <span style={{ color: "#6366F1" }}>Testify</span>
              <span style={{ color: "#4b5563", marginLeft: "6px", marginRight: "6px" }}>/</span>
              <span style={{ color: "#94a3b8" }}>
                {activeView === "analyze"   && "Analyze"}
                {activeView === "testplans" && "Test Plans"}
              </span>
            </span>
            {isGenerating && (
              <span className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5"
                style={{ backgroundColor: "rgba(99,102,241,0.15)", color: "#818cf8", fontSize: "11px" }}>
                <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: "#6366F1" }} />
                Analyzing
              </span>
            )}
            {hasResults && !isGenerating && (
              <span className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5"
                style={{ backgroundColor: "rgba(34,197,94,0.1)", color: "#4ade80", fontSize: "11px" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#22c55e" }} />
                Analysis Complete
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {savedPlans.length > 0 && (
              <button
                onClick={() => setActiveView("testplans")}
                className="flex items-center gap-1.5 rounded px-2.5 py-1 transition-colors"
                style={{ backgroundColor: "rgba(99,102,241,0.1)", color: "#818cf8", fontSize: "11px" }}
              >
                {savedPlans.length} saved plan{savedPlans.length !== 1 ? "s" : ""}
              </button>
            )}
            <span style={{ color: "#334155", fontSize: "12px" }}>v1.0.0</span>
            <div className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #6366F1 0%, #a855f7 100%)", fontSize: "11px", color: "white" }}>
              JD
            </div>
          </div>
        </header>

        {activeView === "testplans" ? (
          <TestPlansTab plans={savedPlans} onDelete={handleDeletePlan} />
        ) : (
          <div className="flex flex-1 overflow-hidden relative">
            <InputPane
              requirement={requirement}
              schema={schema}
              onRequirementChange={setRequirement}
              onSchemaChange={setSchema}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
              isCollapsed={inputCollapsed}
              onToggleCollapse={() => setInputCollapsed((v) => !v)}
            />
            <AnalysisPane
              findings={findings}
              isVisible={hasResults}
              isCollapsed={analysisCollapsed}
              onToggleCollapse={() => setAnalysisCollapsed((v) => !v)}
            />
            <ResultsPane
              testCases={testCases}
              isVisible={hasResults}
              viewFilter={viewFilter}
              onViewFilterChange={setViewFilter}
              isCollapsed={resultsCollapsed}
              onToggleCollapse={() => setResultsCollapsed((v) => !v)}
              onSavePlan={() => setShowSaveModal(true)}
            />
            <LoadingOverlay isVisible={isGenerating} />
          </div>
        )}
      </div>

      <DemoCard onLoadDemo={handleLoadDemo} />

      <SavePlanModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleSavePlan}
        testCaseCount={testCases.length}
      />
    </div>
  );
}

function delay(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}
