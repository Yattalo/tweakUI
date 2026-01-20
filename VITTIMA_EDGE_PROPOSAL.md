# Vittima Edge Features Proposal

Based on the latest advancements (Jan 2025) in the Vercel AI SDK, Google Gemini, and Anthropic Claude ecosystems, we propose the following "Vittima Edge" features.

## 1. Deep Thought Planning with Gemini 2.0 Flash Thinking

**Model:** `gemini-2.0-flash-thinking-exp-01-21`

This model is optimized for reasoning and complex planning. It should be used for the "Deep Planning" phase of the Vittima workflow, where the agent breaks down user requests into granular implementation tasks.

**Implementation:**
- Configure `deep-planning` alias in `lib/ai/providers.ts`.
- Use the `thinkingConfig` (or model-specific reasoning tokens) if available, or rely on the model's inherent fine-tuning for thought chains.

## 2. Visual Verification with Multimodal Agents

**Primary Model:** `claude-3-5-sonnet-20241022` (Computer Use)
**Fallback/Alternative:** `gemini-2.0-flash` (Multimodal)

Visual verification allows the agent to "see" the generated UI.
- **Claude 3.5 Sonnet:** Supports "Computer Use" to interact with the browser (click, scroll) and verify dynamic behavior.
- **Gemini 2.0 Flash:** High-speed multimodal analysis for static screenshots.

**Proposal:**
- Implement a `visualAgent` that receives screenshots of the rendered component.
- The agent verifies visual regression and design fidelity.

## 3. Autonomous Tool Loops (AI SDK 5)

**Current Status:** `ai@5.0.28`

We leverage the `generateText` and `streamUI` functions with `tools` and `maxSteps` (introduced in recent SDK versions) to create autonomous loops without needing a separate "Agent" class abstraction (which is a feature of the upcoming SDK 6).

**Workflow:**
1. **Planning:** `planningAgent` (Gemini 2.0 Thinking) creates a plan.
2. **Coding:** `codingAgent` (Gemini 2.0 Flash) executes the plan using file system tools.
3. **Verification:** `visualAgent` (Claude/Gemini) checks the result.
4. **Loop:** If verification fails, `codingAgent` is invoked again with feedback.

## Roadmap

1.  **Immediate:** Configure `gemini-2.0-flash-thinking-exp-01-21` and `gemini-2.0-flash`.
2.  **Next:** Implement the `runVittimaWorkflow` orchestrator in `lib/ai/vittima-agents.ts`.
3.  **Future:** Integrate Playwright for the Visual Verification agent to capture screenshots automatically.
