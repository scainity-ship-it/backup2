
'use server';

/**
 * @fileOverview A Genkit flow for generating videos using the Veo model.
 *
 * This file defines:
 * - `generateVideo`: A function that takes a text prompt and generates a video.
 * - `GenerateVideoInput`: The input type for the `generateVideo` function.
 * - `GenerateVideoOutput`: The return type for the `generateVideo` function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'genkit';
import { MediaPart } from 'genkit';


const GenerateVideoInputSchema = z.object({
  prompt: z.string().describe('A detailed text description of the video to generate.'),
});
export type GenerateVideoInput = z.infer<typeof GenerateVideoInputSchema>;

const GenerateVideoOutputSchema = z.object({
  videoUrl: z.string().describe('The data URI of the generated video, or an error message if generation failed.'),
});
export type GenerateVideoOutput = z.infer<typeof GenerateVideoOutputSchema>;


async function downloadVideo(video: MediaPart): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables.');
    }
  
    const url = `${video.media!.url}&key=${apiKey}`;
  
    try {
      const videoDownloadResponse = await fetch(url);
      if (!videoDownloadResponse.ok || !videoDownloadResponse.body) {
        throw new Error(`Failed to fetch video: ${videoDownloadResponse.status} ${videoDownloadResponse.statusText}`);
      }
      const arrayBuffer = await videoDownloadResponse.arrayBuffer();
      const buffer = Buffer.from(new Uint8Array(arrayBuffer));
      const base64 = buffer.toString('base64');
      const contentType = videoDownloadResponse.headers.get('content-type') || 'video/mp4';
      return `data:${contentType};base64,${base64}`;
    } catch (error) {
      console.error('Error downloading video:', error);
      throw new Error('Failed to download the generated video asset.');
    }
}

export async function generateVideo(input: GenerateVideoInput): Promise<GenerateVideoOutput> {
    return generateVideoFlow(input);
}


const generateVideoFlow = ai.defineFlow(
  {
    name: 'generateVideoFlow',
    inputSchema: GenerateVideoInputSchema,
    outputSchema: GenerateVideoOutputSchema,
  },
  async (input) => {
    console.log(`Generating video with prompt: ${input.prompt}`);
    
    try {
      let { operation } = await ai.generate({
        model: googleAI.model('veo-3.0-generate-preview'),
        prompt: input.prompt,
      });

      if (!operation) {
        throw new Error('Expected the model to return an operation');
      }

      // Wait until the operation completes.
      while (!operation.done) {
        console.log('Checking video generation status...');
        await new Promise((resolve) => setTimeout(resolve, 5000));
        operation = await ai.checkOperation(operation);
      }

      if (operation.error) {
        throw new Error('Failed to generate video: ' + operation.error.message);
      }

      const video = operation.output?.message?.content.find((p) => !!p.media);
      if (!video) {
        throw new Error('Failed to find the generated video in the operation output.');
      }
      
      const videoDataUri = await downloadVideo(video);

      console.log('Video generated and downloaded successfully.');
      return {
          videoUrl: videoDataUri,
      };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during video generation.';
        console.error(`Video generation failed: ${errorMessage}`);
        return {
            videoUrl: `Sorry, I couldn't create a video for that prompt. Error: ${errorMessage}`,
        };
    }
  }
);
