# Project Vittima: The Agentic UI Designer
**Target Release:** January 2026

## Overview
Vittima is the next evolution of TweekUI, transforming it from a theme editor into an autonomous UI design agent. By leveraging the latest advancements in Large Language Models (LLMs) and Agentic SDKs, Vittima aims to implement features, fix bugs, and refine designs with minimal human oversight.

## Core Technologies
*   **Vercel AI SDK 6:** The backbone for agent orchestration, utilizing the new `Agent` primitive, Tool Execution Approval, and Model Context Protocol (MCP) support.
*   **Gemini 2.5 Flash (Google):** The "Brain" for deep planning and reasoning. Its improved "thinking" capabilities allow for comprehensive architectural analysis before coding begins.
*   **Claude Opus 4.5 (Anthropic):** The "Eyes" for visual verification. Leveraging its "Computer Use" capability, Claude can interact with a headless browser to take screenshots and verify UI elements pixel-perfectly.

## Proposed Edge Features

### 1. Deep Thought Planning (The Architect)
**Powered by:** Gemini 2.5 Flash
**Concept:** Before writing any code, the agent enters a "Deep Thinking" mode. It analyzes the entire codebase context, the user's request, and potential edge cases.
**Implementation:**
*   Utilize `thinkingConfig` with a high `thinkingBudget`.
*   Output a structured `Plan` object that details every file change and potential risk.
*   **Goal:** Reduce "lazy coding" errors and ensure architectural consistency.

### 2. Visual Verification Agent (The QA Engineer)
**Powered by:** Claude Opus 4.5 + Computer Use
**Concept:** Instead of relying solely on unit tests, this agent visually verifies changes.
**Workflow:**
1.  Agent spins up a Live Preview instance.
2.  Agent uses "Computer Use" to navigate to the specific component or theme.
3.  Agent takes a screenshot.
4.  Agent compares the screenshot against the design requirements (or a reference image).
5.  If discrepancies are found, it reports them back to the coding agent.

### 3. Autonomous Tool Loops (The Builder)
**Powered by:** Vercel AI SDK 6
**Concept:** A continuous feedback loop where agents can execute tools, read outputs, and correct themselves without user intervention.
**Key Components:**
*   **Tool Execution Approval:** Critical operations (like file writes or shell commands) request user permission via the UI.
*   **MCP Support:** Standardized connection to local tools (database, git, file system).
*   **Self-Correction:** If a build fails or a test fails, the agent analyzes the error log and attempts a fix automatically (up to a limit).

## Architecture Proposal

```mermaid
graph TD
    User[User Request] --> Planner[Deep Thought Planner (Gemini 2.5)]
    Planner --> Plan[Execution Plan]
    Plan --> Builder[Builder Agent (AI SDK 6)]
    Builder --> Code[Code Changes]
    Code --> Verifier[Visual Verifier (Claude 4.5)]
    Verifier -- "Looks Good" --> Commit[Commit & PR]
    Verifier -- "Visual Bug" --> Builder
```

## Next Steps
1.  **Upgrade AI SDK:** Migrate to `ai@6` and `@ai-sdk/google` / `@ai-sdk/anthropic` latest versions.
2.  **Implement `lib/ai/vittima-agents.ts`:** Draft the agent structures.
3.  **Prototype Visual Verification:** Create a script that uses Claude to check a simple UI component.
