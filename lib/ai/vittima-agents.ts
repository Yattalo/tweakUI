import { generateText } from "ai";
import { myProvider } from "./providers";

/**
 * Vittima Deep Planning Agent
 *
 * Uses a reasoning model to analyze complex requests and produce a structured plan
 * before code generation.
 */
export async function deepPlanTheme(userPrompt: string) {
  const result = await generateText({
    model: myProvider.languageModel("deep-planning"),
    system: `You are an expert design architect for shadcn/ui themes.
Your goal is to analyze the user's request and create a detailed execution plan.

Think deeply about:
1. Color Psychology: What mood does the user want? What specific hex ranges match this?
2. Component Semantics: How should borders, radius, and shadows interact?
3. Accessibility: Contrast ratios for light/dark modes.

Output a concise plan that the coding agent can follow. Do not generate code yet.`,
    prompt: userPrompt,
  });

  return result.text;
}

/**
 * Vittima Visual Verification Agent
 *
 * Analyzes a screenshot of the generated theme to verify it matches the prompt.
 */
export async function verifyVisualTheme(prompt: string, imageBase64: string) {
  const result = await generateText({
    model: myProvider.languageModel("visual-verification"),
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: `I asked for a theme with this description: "${prompt}".\nDoes this screenshot match the request? Critique the colors, contrast, and overall vibe.` },
          { type: "image", image: imageBase64 }
        ]
      }
    ]
  });

  return result.text;
}
