import "server-only";

import { createGoogleGenerativeAI, GoogleGenerativeAIProviderOptions } from "@ai-sdk/google";
// import { createAnthropic } from "@ai-sdk/anthropic"; // Future: Vittima Visual Verifier
import { customProvider } from "ai";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

// Future: const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export const baseProviderOptions = {
  google: {
    thinkingConfig: {
      includeThoughts: false,
      thinkingBudget: 128, // Update to 1024+ for Deep Thought Planning
    },
  } satisfies GoogleGenerativeAIProviderOptions,
};

export const myProvider = customProvider({
  languageModels: {
    base: google("gemini-2.5-flash"),
    "theme-generation": google("gemini-2.5-flash"),
    "prompt-enhancement": google("gemini-2.5-flash"),
    // "visual-verification": anthropic("claude-3-opus-20240229"), // Future: Vittima
  },
});
