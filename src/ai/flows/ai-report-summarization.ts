
'use server';
/**
 * @fileOverview An AI agent for summarizing reports (attendance, exam, health, and fees).
 *
 * - summarizeReport - A function that summarizes reports.
 * - SummarizeReportInput - The input type for the summarizeReport function.
 * - SummarizeReportOutput - The return type for the summarizeReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeReportInputSchema = z.object({
  reportType: z
    .enum(['attendance', 'exam', 'health', 'fees'])
    .describe('The type of report to summarize.'),
  reportData: z
    .string()
    .describe(
      'The report data as a string.  Make sure this is structured data like JSON or CSV.'
    ),
});
export type SummarizeReportInput = z.infer<typeof SummarizeReportInputSchema>;

const SummarizeReportOutputSchema = z.object({
  summary: z.string().describe('The summary of the report.'),
});
export type SummarizeReportOutput = z.infer<typeof SummarizeReportOutputSchema>;

export async function summarizeReport(
  input: SummarizeReportInput
): Promise<SummarizeReportOutput> {
  return summarizeReportFlow(input);
}

const summarizeReportPrompt = ai.definePrompt({
  name: 'summarizeReportPrompt',
  input: {schema: SummarizeReportInputSchema},
  output: {schema: SummarizeReportOutputSchema},
  prompt: `You are an AI assistant that summarizes reports for school/institution administrators.

You will be given a report type and report data. Your goal is to summarize the report data in a concise and informative way, highlighting key trends and insights.

Report Type: {{{reportType}}}
Report Data: {{{reportData}}}

Summary:`,
});

const summarizeReportFlow = ai.defineFlow(
  {
    name: 'summarizeReportFlow',
    inputSchema: SummarizeReportInputSchema,
    outputSchema: SummarizeReportOutputSchema,
  },
  async input => {
    const {output} = await summarizeReportPrompt(input);
    return output!;
  }
);