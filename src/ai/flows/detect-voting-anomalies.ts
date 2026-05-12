'use server';
/**
 * @fileOverview An AI-powered system for detecting anomalies in voting activities.
 *
 * - detectVotingAnomalies - A function that detects suspicious voting activities.
 * - DetectVotingAnomaliesInput - The input type for the detectVotingAnomalies function.
 * - DetectVotingAnomaliesOutput - The return type for the detectVotingAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectVotingAnomaliesInputSchema = z.object({
  electionId: z.string().describe('The ID of the election being monitored.'),
  votingActivitySummary:
    z.string().describe('A summary of recent voting activities, patterns, or specific events to analyze for anomalies. This could be a description of unusual spikes, repeated votes, or other suspicious patterns.'),
});
export type DetectVotingAnomaliesInput = z.infer<
  typeof DetectVotingAnomaliesInputSchema
>;

const AnomalyDetailsSchema = z.object({
  type: z
    .string()
    .describe(
      'The type of anomaly detected (e.g., "Suspicious Voting Pattern", "High Volume from Single User", "Unusual Vote Distribution").'
    ),
  description:
    z.string().describe('A detailed description of the detected anomaly, including context and potential impact.'),
  severity: z.enum(['low', 'medium', 'high']).describe('The severity level of the anomaly.').default('medium'),
  recommendedActions:
    z.array(z.string()).describe('Recommended actions for administrators to investigate or mitigate the anomaly.'),
});

const DetectVotingAnomaliesOutputSchema = z.object({
  isAnomalyDetected: z
    .boolean()
    .describe(
      'True if any suspicious activity or potential irregularity is detected.'
    ),
  anomalyDetails: z
    .array(AnomalyDetailsSchema)
    .describe(
      'A list of detected anomalies, their descriptions, severity, and recommended actions. This array will be empty if no anomalies are detected.'
    ),
});
export type DetectVotingAnomaliesOutput = z.infer<
  typeof DetectVotingAnomaliesOutputSchema
>;

export async function detectVotingAnomalies(
  input: DetectVotingAnomaliesInput
): Promise<DetectVotingAnomaliesOutput> {
  return detectVotingAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectVotingAnomaliesPrompt',
  input: {schema: DetectVotingAnomaliesInputSchema},
  output: {schema: DetectVotingAnomaliesOutputSchema},
  prompt: `You are an AI-powered anomaly detection system for academic leadership elections. Your task is to analyze provided voting activity summaries for a given election and identify any suspicious patterns or irregularities that could indicate fraudulent activity or system malfunction. Based on your analysis, determine if an anomaly is detected and provide detailed descriptions, severity, and recommended actions for each anomaly.

Analyze the following voting activity for Election ID: {{{electionId}}}
Voting Activity Summary: {{{votingActivitySummary}}}

When no anomalies are detected, set 'isAnomalyDetected' to false and provide an empty 'anomalyDetails' array.

When anomalies are detected, set 'isAnomalyDetected' to true and populate the 'anomalyDetails' array with one or more anomaly objects. For each anomaly, clearly state its type, provide a comprehensive description, assign a severity level ('low', 'medium', 'high'), and suggest concrete recommended actions.`,
});

const detectVotingAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectVotingAnomaliesFlow',
    inputSchema: DetectVotingAnomaliesInputSchema,
    outputSchema: DetectVotingAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
