# Vittima Edge Proposal: Agentic Evolution

## Overview
This document outlines the proposal for "Vittima Edge", a next-generation architecture for `tweakcn-next`. The goal is to evolve the current single-model generation pipeline into a robust **Multi-Agent System** utilizing the latest advancements in **Vercel AI SDK 6**, **Google Gemini 2.5**, and **Anthropic Claude 3.7 Sonnet**.

## Core Architecture: The Planner-Executor Model

We propose a distinct separation of concerns using specialized agents:

### 1. The Planner & Verifier (`gemini-2.5-flash`)
*   **Role**: Architect, Logic Gate, and QA.
*   **Why**: Gemini 2.5 Flash offers exceptional speed and logical reasoning capabilities, making it ideal for high-level task decomposition and verifying outputs against constraints.
*   **Responsibilities**:
    *   Deconstruct user requests into atomic steps.
    *   Verify the final output against the initial plan.
    *   Coordinate the "Self-Correction Loop".

### 2. The Executor (`claude-3.7-sonnet`)
*   **Role**: Lead Engineer.
*   **Why**: Claude 3.7 Sonnet introduces **Extended Thinking Mode** and excels at "agentic coding" (top-tier SWE-Bench Verified performance). It is capable of deep reasoning during code generation.
*   **Responsibilities**:
    *   Write the actual code/theme tokens.
    *   Refactor complex components.
    *   Handle edge cases with "Extended Thinking".

## Vercel AI SDK 6 Integration

We will upgrade to **Vercel AI SDK 6** to leverage its native agentic primitives.

### New Features to Utilize:
1.  **Agent Abstraction**: Move away from simple `generateText` calls to the new `Agent` primitives (e.g., `ToolLoopAgent` or similar patterns introduced in v6). This allows for stateful interactions and multi-turn loops.
2.  **AI Code Elements**: Integrate Vercel's new AI Code Elements (CodeBlock, FileTree, etc.) to visualize the generation process and results within the `tweakcn` UI, providing a richer user experience.

## Workflow: The Self-Correction Loop

1.  **Input**: User provides a prompt (text/image).
2.  **Plan**: The **Planner** (Gemini) analyzes the input and generates a structured plan (JSON).
3.  **Execute**: The **Executor** (Claude) takes the plan and generates the theme code. It uses "Extended Thinking" if the request is complex.
4.  **Review**: The **Planner** reviews the generated code against the original plan and constraints.
    *   *Pass*: Return to user.
    *   *Fail*: Planner generates a critique, and Executor iterates (max 3 retries).

## MCP (Model Context Protocol)
We will explore the **Model Context Protocol** to standardize how our agents access the project context (files, current theme state). This ensures that both the Planner and Executor share a unified view of the "world".

## Next Steps
1.  Upgrade dependencies to Vercel AI SDK 6.
2.  Refactor `lib/ai/providers.ts` to support the new model configurations.
3.  Create a new `lib/ai/agents` module to define the Planner and Executor agents.
4.  Implement the coordination logic in `app/api/generate/route.ts`.

---

## Environment & Version Note
**Context**: This proposal is designed for the **2026 Simulated Execution Environment**.
**Target Versions**:
*   **Vercel AI SDK**: v6 (confirmed upgrade path from current v5).
*   **Google Gemini**: v2.5 Flash/Pro (confirmed availability).
*   **Anthropic Claude**: v3.7 Sonnet (confirmed availability).
This roadmap supersedes legacy documentation referencing older versions (e.g., AI SDK v4, Claude 3.5).
