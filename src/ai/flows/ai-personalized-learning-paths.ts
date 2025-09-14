'use server';

/**
 * @fileOverview Generates personalized AI learning paths for students.
 *
 * - generatePersonalizedLearningPath - A function that generates a personalized learning path for a student.
 * - PersonalizedLearningPathInput - The input type for the generatePersonalizedLearningPath function.
 * - PersonalizedLearningPathOutput - The return type for the generatePersonalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  studentProfile: z
    .string()
    .describe(
      'A detailed profile of the student, including their learning style, strengths, weaknesses, and academic history.'
    ),
  subject: z.string().describe('The subject for which the learning path is being generated.'),
  topic: z.string().describe('The specific topic within the subject.'),
  desiredOutcome: z
    .string()
    .describe(
      'A description of what the student should be able to do or understand upon completion of the learning path.'
    ),
});
export type PersonalizedLearningPathInput = z.infer<typeof PersonalizedLearningPathInputSchema>;

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z.string().describe('A detailed, step-by-step learning path tailored to the student.'),
});
export type PersonalizedLearningPathOutput = z.infer<typeof PersonalizedLearningPathOutputSchema>;

export async function generatePersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an expert educator specializing in creating personalized learning paths for students.

  Given the following student profile, subject, topic, and desired outcome, generate a detailed and personalized learning path.

  Student Profile: {{{studentProfile}}}
  Subject: {{{subject}}}
  Topic: {{{topic}}}
  Desired Outcome: {{{desiredOutcome}}}

  The learning path should include specific resources, activities, and assessments tailored to the student's learning style and needs.
`,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);