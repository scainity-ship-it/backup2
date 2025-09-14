
'use server';

/**
 * @fileOverview An AI flow to summarize long school or institution names.
 *
 * - summarizeSchoolNames - A function that takes a list of school/institution names and returns summarized versions.
 * - SchoolNameSummarizerInput - The input type for the summarizeSchoolNames function.
 * - SchoolNameSummarizerOutput - The return type for the summarizeSchoolNames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SchoolNameSummarizerInputSchema = z.object({
  names: z.array(z.string()).describe('A list of long school or institution names to be summarized.'),
});
export type SchoolNameSummarizerInput = z.infer<typeof SchoolNameSummarizerInputSchema>;

const SchoolNameSummarizerOutputSchema = z.object({
  summaries: z.array(z.string()).describe('A list of summarized school/institution names, each 4 to 5 words long.'),
});
export type SchoolNameSummarizerOutput = z.infer<typeof SchoolNameSummarizerOutputSchema>;

export async function summarizeSchoolNames(input: SchoolNameSummarizerInput): Promise<SchoolNameSummarizerOutput> {
  return schoolNameSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'schoolNameSummarizerPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  input: {schema: SchoolNameSummarizerInputSchema},
  output: {schema: SchoolNameSummarizerOutputSchema},
  prompt: `You are an expert at concisely summarizing text. You will be given a JSON array of long school or institution names. Your task is to summarize each name to be between 4 and 5 words long. Maintain the core identity of the school/institution in the summary.

**Instructions:**
1.  Read the input array of names.
2.  For each name, create a concise summary that is 4 to 5 words long.
3.  Return the summaries as a JSON array in the same order as the input.

**Example Input:**
{
  "names": [
    "The Royal and Ancient College of Saint Mary's on the Hill for Performing Arts and Sciences",
    "International Academy for the Advancement of Technology and Global Studies"
  ]
}

**Example Output:**
{
  "summaries": [
    "St. Mary's College for Arts",
    "International Academy of Technology"
  ]
}

**Input Data:**
{{{json names}}}
`,
});

const schoolNameSummarizerFlow = ai.defineFlow(
  {
    name: 'schoolNameSummarizerFlow',
    inputSchema: SchoolNameSummarizerInputSchema,
    outputSchema: SchoolNameSummarizerOutputSchema,
  },
  async input => {
    if (input.names.length === 0) {
        return { summaries: [] };
    }
    const {output} = await prompt(input);
    return output!;
  }
);