Analyze the failed Playwright test below and return a root-cause analysis.

Test: {{TITLE}}
File: {{FILE}}

Error message:
{{ERROR}}

Stack trace:
{{STACK}}

Return exactly this JSON shape and nothing else:
{"severity": "critical | high | medium | low", "priority": "P0 | P1 | P2 | P3", "rootCause": "string", "fixes": ["string", "string"]}

Rules:
- severity: how much the failure blocks the product (critical = hard blocker / data loss, high = a core flow is broken, medium = feature broken with a workaround, low = cosmetic).
- priority: how soon it must be fixed (P0 = immediately, P1 = next, P2 = soon, P3 = later).
- rootCause: one specific sentence on the most likely cause, using the error and stack. Do not invent facts beyond what is given.
- fixes: 2-4 concrete, actionable steps to fix the test or the product.
