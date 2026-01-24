# Vittima Edge Proposal: Agentic Coding Evolution

## Executive Summary
This document proposes the "Vittima Edge" architecture, a significant upgrade to TweakUI's AI capabilities. By leveraging the **Vercel AI SDK 6.0**, **Model Context Protocol (MCP)**, and a **Multi-Agent** workflow, we aim to transform the current single-shot generation into a robust, self-correcting, and deeply planned coding system.

## Core Technologies
*   **Vercel AI SDK 6**: Adopting the latest `ai` package (v6) to utilize improved `generateText` / `streamText` primitives, multi-step tool calls, and standardized middleware support.
*   **Model Context Protocol (MCP)**: Implementing MCP to provide agents with standardized access to the file system, git history, and project structure, replacing ad-hoc context gathering.

## Model Strategy
We will utilize a specialized "Best-of-Breed" model strategy:

1.  **Planner & Verifier: Google Gemini 2.5 Flash**
    *   **Role**: High-speed reasoning, large context analysis, and verification.
    *   **Advancement**: Leveraging Gemini's massive context window and improved instruction following for "Deep Planning" and code review.
    *   **Cost Efficiency**: Low latency and cost allow for multiple verification loops.

2.  **Executor: Anthropic Claude 3.7 Sonnet**
    *   **Role**: Complex code generation and implementation.
    *   **Advancement**: Utilizing Claude 3.7's state-of-the-art coding capabilities and "Extended Thinking" (beta) for solving architectural challenges.

## Architecture: The "Tri-Agent" Workflow

The system is composed of three distinct agents:

### 1. The Planner (Deep Planning Mode)
Before any code is written, the Planner analyzes the user's request.
*   **Interactive Clarification**: If the request is ambiguous, the Planner asks targeted questions.
*   **Plan Sign-off**: The Planner generates a step-by-step execution plan. The user must approve or refine this plan before execution begins.
*   **Output**: A structured `ExecutionPlan` object.

### 2. The Executor (Agentic Coding)
The Executor takes the signed-off plan and implements it.
*   **Tool Use**: Uses MCP tools to `read_file`, `write_file`, `run_command`.
*   **Step-by-Step Execution**: Executes the plan incrementally, maintaining state.
*   **Context**: Receives the full plan and relevant file context via MCP.

### 3. The Verifier (Self-Healing)
After the Executor completes a task, the Verifier steps in.
*   **Static Analysis**: Runs linters (`eslint`, `tsc`).
*   **Visual Check**: (Future) Analyzes screenshots or DOM snapshots.
*   **Feedback Loop**: If issues are found, the Verifier rejects the changes and provides specific feedback to the Executor for a "Self-Healing" retry loop.

## Integration Roadmap

### Phase 1: Foundation (Immediate)
- [ ] Upgrade `ai` to `^6.0.0`.
- [ ] Upgrade `@ai-sdk/google` to `^3.0.0`.
- [ ] Add `@ai-sdk/anthropic` dependency.
- [ ] Configure `lib/ai/providers.ts` to export specific model instances (`plannerModel`, `executorModel`).

### Phase 2: Agent Implementation
- [ ] Create `lib/ai/agents/planner.ts`.
- [ ] Create `lib/ai/agents/executor.ts`.
- [ ] Create `lib/ai/agents/verifier.ts`.
- [ ] Implement "Deep Planning" prompt in `lib/ai/prompts.ts`.

### Phase 3: Workflow Orchestration
- [ ] Update the main generation route to orchestrate the hand-offs between agents.
- [ ] Implement the user-feedback UI for the "Plan Sign-off" stage.

## Changelog Highlights & Justification
*   **Gemini 2.5 Flash**: Recently optimized for agentic workloads with faster function calling and better long-context performance, making it ideal for the "Planner" role which requires ingesting the entire repo context.
*   **Claude 3.7 Sonnet**: Newest release featuring "thinking" capabilities that drastically improve performance on complex coding tasks, justifying its role as the primary "Executor".
*   **AI SDK 6**: Introduces `experimental_telemetry` and better error handling for multi-step agent runs, critical for the stability of our proposed Tri-Agent system.
