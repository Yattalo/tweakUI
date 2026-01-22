# Vittima Edge Proposal: Agentic Coding & Reasoning

## Overview
This document proposes the next generation of "Vittima Edge" features for `tweakcn-next`, leveraging the latest advancements in the Vercel AI SDK (v6), Google Gemini 2.0, and Anthropic Claude 3.7.

## Changelog Analysis & New Capabilities

### Vercel AI SDK 6.0
- **Agent Abstraction**: New `Agent` and `ToolLoopAgent` classes simplify the creation of autonomous agents that can loop through tool calls.
- **Structured Outputs**: Enhanced support for structured object generation, critical for reliable theme token output.
- **Middleware**: Improved middleware for logging and observability.

### Google Gemini 2.0
- **Gemini 2.0 Flash**: A high-speed, multimodal model capable of analyzing images and video with low latency. Ideal for "Visual Verification".
- **Gemini 2.0 Flash Thinking**: Specialized for reasoning tasks with visible chain-of-thought.
- **Search & Tooling**: Native integration with Google Search and grounding.

### Anthropic Claude 3.7
- **Claude 3.7 Sonnet**: A hybrid reasoning model that allows toggling "Extended Thinking". It excels at complex coding tasks and following intricate instructions.
- **Claude Code**: A new CLI tool demonstrating the power of agentic coding.

## Proposed "Vittima Edge" Features

We propose three core agentic workflows to enhance the theme generation process:

### 1. Deep Thought Planner (The Architect)
**Model**: `claude-3-7-sonnet-latest` (with Extended Thinking enabled) or `gemini-2.0-flash-thinking-exp-01-21`
**Purpose**: To take vague or complex user requests (e.g., "Make a theme that feels like a rainy cyberpunk city") and break them down into precise, atomic token changes.
**Workflow**:
1.  **Input**: User prompt + optional reference image.
2.  **Thinking**: The model reasons about color theory, contrast, and mood alignment.
3.  **Output**: A structured "Theme Plan" detailing specific hex codes, radius values, and shadow styles before any generation happens.

### 2. Visual Verifier (The Critic)
**Model**: `gemini-2.0-flash`
**Purpose**: To provide a feedback loop by "looking" at the generated result.
**Workflow**:
1.  **Input**: A screenshot (or DOM snapshot) of the generated theme preview.
2.  **Analysis**: The model compares the visual output against the original user intent.
3.  **Feedback**: It flags issues (e.g., "The primary text has low contrast on the card background").

### 3. Self-Correcting Theme Engine (The Engineer)
**Implementation**: `ToolLoopAgent` (AI SDK 6)
**Purpose**: To autonomously iterate on the theme until it passes verification.
**Workflow**:
1.  Receives the Plan from the Architect.
2.  Generates the theme (using the existing `generate-theme` tool).
3.  Calls the Visual Verifier.
4.  If the Verifier rejects it, the Engine adjusts the tokens and retries (up to a max step count).

## Implementation Roadmap

### Phase 1: Foundation Upgrade
- Upgrade `ai` to `^6.0.0`.
- Update `@ai-sdk/google` and add `@ai-sdk/anthropic`.
- Correct model references in `lib/ai/providers.ts` (Change `gemini-2.5-flash` to `gemini-2.0-flash`).

### Phase 2: Agent Definitions
- Create `lib/ai/vittima-agents.ts`.
- Implement `DeepPlanningAgent` using `generateObject` with reasoning.
- Implement `VisualVerificationAgent` using `generateText` with image inputs.

### Phase 3: Integration
- Expose a "Deep Mode" toggle in the UI.
- When enabled, route requests through the Planner -> Engine -> Verifier loop.
- Display the "Reasoning" logs to the user for transparency.

## Configuration Updates
We recommend updating `lib/ai/providers.ts` to include the new models:

```typescript
export const myProvider = customProvider({
  languageModels: {
    base: google("gemini-2.0-flash"),
    "theme-generation": google("gemini-2.0-flash"), // Fast, good for single-shot
    "deep-planning": anthropic("claude-3-7-sonnet-latest"), // Best for reasoning
    "visual-verification": google("gemini-2.0-flash"), // Multimodal
  },
});
```
