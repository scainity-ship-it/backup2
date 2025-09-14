
'use server';
/**
 * @fileOverview A Genkit flow for generating images.
 *
 * This file defines:
 * - `generateImage`: A function that takes a text prompt and generates an image.
 * - `GenerateImageInput`: The input type for the `generateImage` function.
 * - `GenerateImageOutput`: The return type for the `generateImage` function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const GenerateImageInputSchema = z.object({
  prompt: z.string().describe('A detailed text description of the image to generate.'),
});
export type GenerateImageInput = z.infer<typeof GenerateImageInputSchema>;

const GenerateImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image, or an error message if generation failed.'),
});
export type GenerateImageOutput = z.infer<typeof GenerateImageOutputSchema>;

export async function generateImage(input: GenerateImageInput): Promise<GenerateImageOutput> {
  return generateImageFlow(input);
}

const generateImageFlow = ai.defineFlow(
  {
    name: 'generateImageFlow',
    inputSchema: GenerateImageInputSchema,
    outputSchema: GenerateImageOutputSchema,
  },
  async (input) => {
    console.log(`Generating image with prompt: ${input.prompt}`);
    
    try {
      const {media} = await ai.generate({
        model: googleAI.model('imagen-4.0-fast-generate-001'),
        prompt: input.prompt,
      });

      if (!media?.url) {
        throw new Error('Image generation failed to produce an image. This could be due to safety filters or a model issue.');
      }

      console.log('Image generated successfully.');
      return {
        imageUrl: media.url,
      };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during image generation.';
        console.error(`Image generation failed: ${errorMessage}`);
        return {
            imageUrl: `Sorry, I couldn't create an image for that prompt. Please try a different, more descriptive prompt. Error: ${errorMessage}`,
        };
    }
  }
);
