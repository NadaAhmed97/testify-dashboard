# Testify Dashboard — Master Blueprint Prompt

This file documents the original Figma Make prompt used to generate the Testify AI-powered testing dashboard.

The app features a three-pane layout with a fixed sidebar:
- **Input pane** (30%) — Business Requirement + Technical Context inputs
- **Clarity Gap Report pane** (25%) — AI-detected ambiguities and conflicts
- **Generated Test Plan pane** (45%) — Expandable test cases with steps and expected results

### Key Features
- Dark mode palette with Indigo (#6366F1) accent
- 1.8s animated analysis simulation with step-by-step loading overlay
- Confidence rings (green/yellow/red)
- Conflict rows highlighted in red
- Expandable test cases with numbered steps
- "Has Ambiguity" markers in amber
- One-Click Demo with 3 modes: Full, Technical Context Only, Business Req Only
- Save test plans with custom name via modal
- Saved plans appear in Test Plans tab with case count and conflict/ambiguity badges
- `+` button in sidebar resets state to create a new test plan
- All three panes are collapsible
