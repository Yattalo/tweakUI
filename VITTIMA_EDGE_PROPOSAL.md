# Vittima Edge Proposal: Advanced Agentic Coding Features

This proposal outlines the next generation of AI features for **tweakcn**, leveraging the latest advancements in the Vercel AI SDK (v5.0+) and Google's Gemini 2.0 models.

## Core Philosophy: The Vittima Edge
Vittima Edge represents a shift from "One-Shot Generation" to "Deep Agentic Loops". Instead of simply guessing a theme from a prompt, the system will:
1.  **Plan** thoroughly using reasoning models.
2.  **Act** by generating code/tokens.
3.  **Verify** visually using multimodal capabilities.
4.  **Refine** based on feedback.

## Proposed Features

### 1. Vittima Deep Thought (Deep Planning Agent)
**Model:** `gemini-2.0-flash-thinking-exp-01-21`
**Purpose:** Handle complex, abstract, or multi-step user requests.
**Workflow:**
- **Input:** "Make a theme that looks like the Linear website but with a purple tint."
- **Reasoning:** The agent analyzes "Linear website" (dark, minimal, high contrast borders, specific gray scales) and "purple tint" (overlaying a hue shift). It plans the exact hex codes for 50-950 scales before generating the JSON.
- **Output:** A structured plan fed into the theme generator.

### 2. Vittima Visual Verify (Critique Agent)
**Model:** `gemini-2.0-flash` (Multimodal)
**Purpose:** Ensure the generated theme matches the user's intent *visually*.
**Workflow:**
- **Action:** Generate theme and render a preview.
- **Capture:** Take a screenshot (via Playwright or simulated DOM snapshot).
- **Verify:** The agent views the screenshot alongside the original prompt.
- **Critique:** "The contrast on the card component is too low for the 'dark' request."
- **Loop:** Triggers a re-generation with specific correction instructions.

### 3. Self-Healing Registry
**Model:** `gemini-2.0-flash`
**Purpose:** Automatic recovery from build/runtime errors during theme generation.
**Workflow:**
- If `scripts/generate-theme-registry.ts` fails, the error log is captured.
- The agent analyzes the stack trace and the corrupted JSON.
- It proposes a fix (e.g., "Invalid hex code #ZZZZZZ detected") and applies it automatically.

### 4. Interactive "Vibe Check"
**Model:** `gemini-2.0-flash`
**Purpose:** Mid-stream user feedback.
**Workflow:**
- The agent generates 3 variant plans (e.g., "Safe", "Bold", "Experimental").
- User selects a path before full generation.
- Reduces "regeneration fatigue" by aligning on direction first.

## Technical Implementation Strategy

### Phase 1: Foundation (Current)
- [x] Configure `gemini-2.0-flash-thinking` provider.
- [ ] Implement `DeepPlanningAgent` class/function in `lib/ai/vittima-agents.ts`.

### Phase 2: Verification Loop
- [ ] Integrate Playwright for on-the-fly screenshots in a sandbox environment.
- [ ] Create `VisualVerificationAgent` that accepts `image` + `prompt`.

### Phase 3: Integration
- [ ] Update the main UI to show "Thinking..." steps (using `streamObject` with reasoning).
- [ ] Add "Auto-Fix" button for failed themes.

## Changelog & References
- **Vercel AI SDK 5.0**: Leverages standard `generateText` and `streamObject` with improved error handling and tool calling.
- **Gemini 2.0**: Utilizing the speed of Flash for the loop and the reasoning of Thinking for the plan.
