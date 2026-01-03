'use server';

/**
 * @fileOverview An AI agent for evaluating interview performance.
 *
 * - evaluateInterviewPerformance - A function that handles the interview performance evaluation process.
 * - EvaluateInterviewPerformanceInput - The input type for the evaluateInterviewPerformance function.
 * - EvaluateInterviewPerformanceOutput - The return type for the evaluateInterviewPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EvaluateInterviewPerformanceInputSchema = z.object({
  answer: z.string().describe('The answer provided by the interviewee.'),
  communicationSkills: z.string().describe('Description of communication skills observed during the interview.'),
  toneOfVoice: z.string().describe('Description of the tone of voice used by the interviewee.'),
});
export type EvaluateInterviewPerformanceInput = z.infer<typeof EvaluateInterviewPerformanceInputSchema>;

const EvaluateInterviewPerformanceOutputSchema = z.object({
  strengths: z.string().describe('The strengths of the interviewee.'),
  weaknesses: z.string().describe('The weaknesses of the interviewee.'),
  overallFeedback: z.string().describe('Overall feedback on the interview performance.'),
});
export type EvaluateInterviewPerformanceOutput = z.infer<typeof EvaluateInterviewPerformanceOutputSchema>;

export async function evaluateInterviewPerformance(
  input: EvaluateInterviewPerformanceInput
): Promise<EvaluateInterviewPerformanceOutput> {
  return evaluateInterviewPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'evaluateInterviewPerformancePrompt',
  input: {schema: EvaluateInterviewPerformanceInputSchema},
  output: {schema: EvaluateInterviewPerformanceOutputSchema},
  prompt: `You are an expert HR interviewer providing feedback on candidate performance.

  Evaluate the interview performance based on the answer, communication skills, and tone of voice.

  Provide specific feedback on strengths and weaknesses, and suggest actionable improvements.

  Answer: {{{answer}}}
  Communication Skills: {{{communicationSkills}}}
  Tone of Voice: {{{toneOfVoice}}}
  `,
});

const evaluateInterviewPerformanceFlow = ai.defineFlow(
  {
    name: 'evaluateInterviewPerformanceFlow',
    inputSchema: EvaluateInterviewPerformanceInputSchema,
    outputSchema: EvaluateInterviewPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
