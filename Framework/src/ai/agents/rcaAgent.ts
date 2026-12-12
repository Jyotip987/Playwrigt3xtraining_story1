/**
 * RCA (Root Cause Analysis) agent.
 *
 * Runs from the CustomReporter's onEnd for each failed test: it feeds the
 * failure title, location, error and stack to the LLM (via the agent factory)
 * and returns a structured RcaVerdict that the AI Verdict tab renders.
 */

import { createAgent } from './agentFactory';

export interface RcaVerdict {
    severity: 'critical' | 'high' | 'medium' | 'low';
    priority: 'P0' | 'P1' | 'P2' | 'P3';
    rootCause: string;
    fixes: string[];
}

export const rcaAgent = createAgent<RcaVerdict>({
    name: 'rca',
    prompt: 'rca.prompt.md',
    system: 'You are a senior SDET who performs root-cause analysis on failed Playwright tests.',
    temperature: 0,
    schema: {
        type: 'object',
        required: ['severity', 'priority', 'rootCause', 'fixes'],
        properties: {
            severity: { enum: ['critical', 'high', 'medium', 'low'] },
            priority: { enum: ['P0', 'P1', 'P2', 'P3'] },
            rootCause: { type: 'string', minLength: 1 },
            fixes: { type: 'array', minItems: 1, items: { type: 'string', minLength: 1 } },
        },
    },
});

export async function analyzeFailure(input: {
    title: string;
    file: string;
    error: string;
    stack?: string;
}): Promise<RcaVerdict> {
    return rcaAgent.run({
        TITLE: input.title,
        FILE: input.file,
        ERROR: input.error.slice(0, 3000),
        STACK: (input.stack ?? 'No stack trace available.').slice(0, 3000),
    });
}
