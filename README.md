# Testify — AI-Powered Testing Dashboard

A high-fidelity, functional web application prototype for **Testify**, an AI-powered testing tool built with **React**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Three-pane layout**: Input → Clarity Gap Report → Generated Test Plan
- **Collapsible panes** — each pane can be collapsed to maximise space
- **Animated analysis** — 1.8s loading overlay with step-by-step progress
- **Confidence rings** — green (≥90%), yellow (70–90%), red (<70%)
- **Conflict highlighting** — TC-004 rows render with a red background
- **Expandable test cases** — click any row to reveal numbered steps and expected output
- **Ambiguity markers** — expected outputs flagged as "Has Ambiguity" in amber
- **One-Click Demo** with 3 modes:
  1. Business Req + Technical Context (full scenario)
  2. Technical Context Only (schema without user story)
  3. Business Req Only (user story without schema)
- **Save Test Plans** — custom name via modal, stored in-session
- **Test Plans tab** — view saved plans with case count, conflict & ambiguity badges
- **New Test Plan** — `+` button in sidebar resets state

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 + TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Build | Vite 6 |
| Package manager | pnpm |

## Getting Started

```bash
pnpm install
pnpm dev
```

## Project Structure

```
src/
  app/
    App.tsx                  # Root component + demo data
    components/
      Sidebar.tsx             # Left nav with logo + nav + new plan button
      InputPane.tsx           # Business req + schema text areas
      AnalysisPane.tsx        # Clarity gap findings cards
      ResultsPane.tsx         # Test case table with expandable rows
      DemoCard.tsx            # Floating One-Click Demo CTA
      LoadingOverlay.tsx      # Animated analysis overlay
      SavePlanModal.tsx       # Save plan modal
      TestPlansTab.tsx        # Saved plans list + detail view
  styles/
    index.css
    theme.css
    fonts.css
```

## Design System

- **Background**: `#080c14` / `#0d1117`
- **Accent**: `#6366F1` (Indigo)
- **Border**: `#1e2535`
- **Success**: `#22c55e`
- **Warning**: `#f59e0b`
- **Danger**: `#ef4444`
