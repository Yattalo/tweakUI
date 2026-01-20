import "server-only";

import { createGoogleGenerativeAI, GoogleGenerativeAIProviderOptions } from "@ai-sdk/google";
import { customProvider } from "ai";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

export const baseProviderOptions = {
  google: {
    thinkingConfig: {
      includeThoughts: false,
      thinkingBudget: 128,
    },
  } satisfies GoogleGenerativeAIProviderOptions,
};

export const myProvider = customProvider({
  languageModels: {
    base: google("gemini-2.0-flash"),
    "theme-generation": google("gemini-2.0-flash"),
    "prompt-enhancement": google("gemini-2.0-flash"),
    "deep-planning": google("gemini-2.0-flash-thinking-exp-01-21"),
    // Visual verification using Multimodal capabilities of Gemini 2.0
    "visual-verification": google("gemini-2.0-flash"),
  },
});
