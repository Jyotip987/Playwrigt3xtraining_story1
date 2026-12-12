# Taste
- Uses TypeScript for source code and utility files (referred to the LLM gateway as a "TS file"). Confidence: 0.7
- Prefers AI/LLM integrations to return structured JSON output directly. Confidence: 0.6
- Prefers minimal code changes when implementing a request. Confidence: 0.8
- Prefers prompts to live in the /src/ai/prompts folder rather than inline. Confidence: 0.8
- Prefers to be told how to modify code (explanation) rather than having the assistant implement the changes. Confidence: 0.7
- Prefers data-generation methods to be consolidated in a shared utils/DataGenerator.ts file rather than scattered across feature files. Confidence: 0.7
- Wants a thorough, proper explanation of what a piece of code does and why it is required when asked about it (e.g. "explain properly"). Confidence: 0.7
- Prefers the assistant to read through and understand the existing code structure before creating anything new, reusing existing patterns rather than introducing new ones. Confidence: 0.8
- Prefers new AI agents to be defined as a prompt plus an output schema (via the agent factory) rather than as new plumbing. Confidence: 0.8
