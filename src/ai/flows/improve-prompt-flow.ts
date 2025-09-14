
'use server';

/**
 * @fileOverview An AI flow to improve and enhance user-written prompts.
 *
 * - improvePrompt - A function that takes a user's prompt and returns an improved version.
 * - ImprovePromptInput - The input type for the improvePrompt function.
 * - ImprovePromptOutput - The return type for the improvePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImprovePromptInputSchema = z.object({
  prompt: z.string().describe('The user-provided prompt to be improved.'),
});
export type ImprovePromptInput = z.infer<typeof ImprovePromptInputSchema>;

const ImprovePromptOutputSchema = z.object({
  improvedPrompt: z.string().describe('The spell-checked, grammatically correct, and more detailed version of the prompt.'),
});
export type ImprovePromptOutput = z.infer<typeof ImprovePromptOutputSchema>;

export async function improvePrompt(input: ImprovePromptInput): Promise<ImprovePromptOutput> {
  return improvePromptFlow(input);
}

const improvePromptGenkit = ai.definePrompt({
  name: 'improvePrompt',
  input: {schema: ImprovePromptInputSchema},
  output: {schema: ImprovePromptOutputSchema},
  prompt: `You are an expert prompt engineer. Your task is to take a user's prompt and improve it.

**Instructions:**

1.  **Correct Spelling and Grammar:** First, fix any spelling mistakes or grammatical errors in the original prompt.
2.  **Enhance and Add Detail:** Expand upon the user's core idea. Add descriptive details, context, and specific instructions to make the prompt more effective for an AI model. Think about what information would help the AI generate a higher quality, more relevant, and more comprehensive response.
3.  **Maintain the Original Intent:** Do not change the fundamental goal of the user's prompt. Your improved prompt should be a better version of the original, not a completely different request.

**Example 1:**
*   **Original Prompt:** "make a logo for my app scaiapp"
*   **Improved Prompt:** "Create a professional and minimalist vector logo for a new application called 'SCAIAPP'. The design should be modern, clean, and easily recognizable. Use a sophisticated color palette, perhaps incorporating shades of blue and purple to convey technology and intelligence. The logo should be suitable for use on a website, mobile app icon, and other branding materials."

**Example 2:**
*   **Original Prompt:** "explain how black holes work"
*   **Improved Prompt:** "Provide a detailed and comprehensive explanation of black holes suitable for a high school student. Cover the following topics: what black holes are, how they are formed from stars, the concept of an event horizon and singularity, and the effects of their immense gravity on spacetime and nearby objects. Use analogies where possible to make the concepts easier to understand."

**Original user prompt to improve:**
"{{{prompt}}}"
`,
});

const improvePromptFlow = ai.defineFlow(
  {
    name: 'improvePromptFlow',
    inputSchema: ImprovePromptInputSchema,
    outputSchema: ImprovePromptOutputSchema,
  },
  async input => {
    const {output} = await improvePromptGenkit(input);
    return output!;
  }
);