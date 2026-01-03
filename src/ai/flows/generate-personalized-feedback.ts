'use server';

/**
 * @fileOverview A flow that generates personalized feedback and actionable suggestions for improving interview skills.
 *
 * - generatePersonalizedFeedback - A function that generates personalized feedback based on the interview evaluation.
 * - PersonalizedFeedbackInput - The input type for the generatePersonalizedFeedback function.
 * - PersonalizedFeedbackOutput - The return type for the generatePersonalizedFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFeedbackInputSchema = z.object({
  evaluation: z
    .string()
    .describe(
      'The evaluation of the interview performance, including correctness of answers, communication skills, confidence, body language, eye contact, posture, and tone of voice.'
    ),
});
export type PersonalizedFeedbackInput = z.infer<typeof PersonalizedFeedbackInputSchema>;

const PersonalizedFeedbackOutputSchema = z.object({
  feedback: z.string().describe('Personalized feedback on interview performance.'),
  suggestions: z.string().describe('Actionable improvement suggestions.'),
});
export type PersonalizedFeedbackOutput = z.infer<typeof PersonalizedFeedbackOutputSchema>;

export async function generatePersonalizedFeedback(
  input: PersonalizedFeedbackInput
): Promise<PersonalizedFeedbackOutput> {
  return generatePersonalizedFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFeedbackPrompt',
  input: {schema: PersonalizedFeedbackInputSchema},
  output: {schema: PersonalizedFeedbackOutputSchema},
  prompt: `You are an expert interview coach. Based on the following evaluation of an interview, provide personalized feedback and actionable suggestions for improvement.

Evaluation: {{{evaluation}}}

Feedback:
Suggestions:
`,
});

const generatePersonalizedFeedbackFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedFeedbackFlow',
    inputSchema: PersonalizedFeedbackInputSchema,
    outputSchema: PersonalizedFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
