# Vittima Edge Proposal: Next-Generation Agentic Theme Engine

This document outlines the proposal for "Vittima Edge", an advanced agentic coding workflow for TweekUI, leveraging the latest advancements in the Vercel AI SDK 6 and state-of-the-art LLMs.

## 1. Upgrade to Vercel AI SDK 6

To enable true agentic capabilities, we propose upgrading the project from Vercel AI SDK 5 to **SDK 6** (currently available as `6.0.48`).

**Benefits:**
- **Agent Abstraction:** Simplifies the creation of autonomous agents with standardized interfaces.
- **Multi-Agent Orchestration:** Native support for agents calling other agents.
- **MCP (Model Context Protocol):** Standardized way to connect agents to data (files, databases) and tools.
- **Improved Tool Calling:** More robust and type-safe tool execution.

## 2. Vittima Edge Architecture

We propose a multi-agent system nicknamed "Vittima Edge" to handle complex theme generation and verification tasks.

### The Trio of Agents

1.  **Deep Thought Planner (The Architect)**
    *   **Model:** `anthropic/claude-3-7-sonnet` (or latest available reasoning model).
    *   **Role:** Analyzes user requests, understands abstract concepts (e.g., "Cyberpunk Sunset"), and breaks them down into specific color theory requirements and component styling strategies.
    *   **Output:** A structured plan and constraints for the generator.

2.  **Visual Artist (The Executor)**
    *   **Model:** `google/gemini-2.5-flash` (or `gemini-2.0-flash`).
    *   **Role:** Takes the plan and generates the actual JSON theme configuration. It focuses on speed and adherence to the schema.
    *   **Tools:** Access to color manipulation libraries (culori) to ensure valid color values.

3.  **Visual Verifier (The Critic)**
    *   **Model:** `google/gemini-2.5-flash` or `gemini-3-flash` (if available).
    *   **Role:** Validates the generated theme against accessibility standards (WCAG contrast ratios) and the original intent.
    *   **Capability:** Can review the raw JSON values and, in future iterations, analyze screenshots of the live preview if integrated with a headless browser.

## 3. Model Configuration & Access

We will verify and optimize the configuration in `lib/ai/providers.ts`.

*   **Current Config:** `gemini-2.5-flash`
*   **Action:** Ensure that the Google AI Studio project connected to this application has access to `gemini-2.5-flash`. If this model is in preview or requires specific allowlisting, we will implement a fallback to `gemini-2.0-flash`.

## 4. MCP (Model Context Protocol) Integration

Vittima Edge will embrace the Model Context Protocol to make TweekUI "agent-ready".

*   **Theme Registry as MCP Resource:** Expose the `public/r/themes` directory as an MCP resource. This allows external coding agents (like Cursor or Claude Desktop) to:
    *   Read existing themes.
    *   Understand the theme structure.
    *   Propose edits based on the actual codebase state.
*   **Database as MCP Resource:** Securely expose read-access to the Drizzle ORM via MCP for advanced querying by the Planner agent.

## 5. Implementation Roadmap

1.  **Dependency Upgrade:** Update `ai` and provider packages to latest versions (SDK 6).
2.  **Model Verification:** Confirm access to `gemini-2.5-flash` and `claude-3-7-sonnet`.
3.  **Agent Implementation:** Create the `Planner`, `Artist`, and `Verifier` agents using `ai` SDK 6 `Agent` class.
4.  **Workflow Orchestration:** Build the API route that chains these agents together for the "Generate Theme" feature.
5.  **MCP Server:** (Optional/Phase 2) Implement a local MCP server for the project.
