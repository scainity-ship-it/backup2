'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating AI-based report card feedback.
 *
 * It includes:
 * - `generateReportCardFeedback`:  A function that takes student-specific data and generates personalized feedback.
 * - `ReportCardFeedbackInput`: The input type for the `generateReportCardFeedback` function.
 * - `ReportCardFeedbackOutput`: The output type for the `generateReportCardFeedback` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReportCardFeedbackInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  className: z.string().describe('The class name of the student.'),
  subject: z.string().describe('The subject for which feedback is being generated.'),
  teacherName: z.string().describe('The name of the teacher providing feedback.'),
  strengths: z.string().describe('A description of the student\'s strengths in the subject.'),
  areasForImprovement: z
    .string()
    .describe('A description of the areas where the student can improve.'),
  overallPerformance: z.string().describe('A summary of the student\'s overall performance.'),
});
export type ReportCardFeedbackInput = z.infer<typeof ReportCardFeedbackInputSchema>;

const ReportCardFeedbackOutputSchema = z.object({
  feedback: z
    .string()
    .describe('AI-generated personalized feedback for the report card.'),
});
export type ReportCardFeedbackOutput = z.infer<typeof ReportCardFeedbackOutputSchema>;

export async function generateReportCardFeedback(
  input: ReportCardFeedbackInput
): Promise<ReportCardFeedbackOutput> {
  return reportCardFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reportCardFeedbackPrompt',
  input: {schema: ReportCardFeedbackInputSchema},
  output: {schema: ReportCardFeedbackOutputSchema},
  prompt: `You are an experienced teacher providing feedback for a student's report card.

  Based on the provided information, generate personalized and constructive feedback that highlights the student's strengths and suggests areas for improvement.
  The feedback should be encouraging and aimed at promoting the student's learning and development.

  Student Name: {{{studentName}}}
  Class: {{{className}}}
  Subject: {{{subject}}}
  Teacher Name: {{{teacherName}}}
  Strengths: {{{strengths}}}
  Areas for Improvement: {{{areasForImprovement}}}
  Overall Performance: {{{overallPerformance}}}

  Generated Feedback:`,
});

const reportCardFeedbackFlow = ai.defineFlow(
  {
    name: 'reportCardFeedbackFlow',
    inputSchema: ReportCardFeedbackInputSchema,
    outputSchema: ReportCardFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);