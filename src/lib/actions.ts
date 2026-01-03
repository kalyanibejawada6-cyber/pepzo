'use server';

import { z } from 'zod';
import {
  evaluateInterviewPerformance,
  EvaluateInterviewPerformanceOutput,
} from '@/ai/flows/evaluate-interview-performance';
import {
  generatePersonalizedFeedback,
  PersonalizedFeedbackOutput,
} from '@/ai/flows/generate-personalized-feedback';

const formSchema = z.object({
  answer: z.string().min(10, {
    message: 'Answer must be at least 10 characters.',
  }),
  communicationSkills: z.string(),
  toneOfVoice: z.string(),
});

export type FeedbackResult = EvaluateInterviewPerformanceOutput &
  PersonalizedFeedbackOutput;
export type FormState = {
  message: string;
  data?: FeedbackResult;
  error?: boolean;
};

export async function getInterviewFeedback(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    answer: formData.get('answer'),
    communicationSkills: formData.get('communicationSkills'),
    toneOfVoice: formData.get('toneOfVoice'),
  });

  if (!validatedFields.success) {
    return {
      message:
        validatedFields.error.flatten().fieldErrors.answer?.[0] ||
        'Invalid input.',
      error: true,
    };
  }

  const { answer, communicationSkills, toneOfVoice } = validatedFields.data;

  try {
    const evaluationResult = await evaluateInterviewPerformance({
      answer,
      communicationSkills,
      toneOfVoice,
    });

    const evaluationString = `
      Answer Provided: ${answer}
      Self-Assessed Communication Skills: ${communicationSkills}
      Self-Assessed Tone of Voice: ${toneOfVoice}
      AI Evaluation Strengths: ${evaluationResult.strengths}
      AI Evaluation Weaknesses: ${evaluationResult.weaknesses}
    `;

    const personalizedFeedbackResult = await generatePersonalizedFeedback({
      evaluation: evaluationString,
    });

    return {
      message: 'Feedback generated successfully.',
      data: {
        ...evaluationResult,
        ...personalizedFeedbackResult,
      },
    };
  } catch (e) {
    return {
      message: 'Failed to generate feedback. Please try again.',
      error: true,
    };
  }
}
