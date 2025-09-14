
'use server';

/**
 * @fileOverview AI Chatbot Assistant for students.
 *
 * - aiChatbotAssistant - A function that allows students to ask questions and receive helpful answers.
 * - AIChatbotAssistantInput - The input type for the aiChatbotAssistant function.
 * - AIChatbotAssistantOutput - The return type for the aiChatbotAssistant function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';
import type {MediaPart} from 'genkit';
import { getStockPrice as getStockPriceService } from '@/services/stock';
import { createSchool as createSchoolService, CreateSchoolInput } from '@/services/school';
import { generateImage } from './generate-image-flow';
import { createPdf as createPdfService } from '@/services/pdf';
import { createDocx as createDocxService } from '@/services/docx';
import { createPptx as createPptxService } from '@/services/pptx';
import { sendVerificationSms as sendVerificationSmsService } from './sms-verification-flow';

const getStockPrice = ai.defineTool(
  {
    name: 'getStockPrice',
    description: 'Returns the current market value of a stock for a given ticker symbol.',
    inputSchema: z.object({
      ticker: z.string().describe('The ticker symbol of the stock (e.g., GOOGL, AAPL).'),
    }),
    outputSchema: z.number(),
  },
  async (input) => {
    return getStockPriceService(input.ticker);
  }
);

const createSchool = ai.defineTool(
    {
        name: 'createSchool',
        description: 'Creates a new school or institution account. Use this when a user wants to register a new school/institution. You must collect all the required information (school/institution name, administrator name, username, email, and password) from the user before calling this tool.',
        inputSchema: CreateSchoolInput,
        outputSchema: z.object({
            success: z.boolean(),
            message: z.string(),
        }),
    },
    async (input) => {
        return createSchoolService(input);
    }
);

const createDocument = ai.defineTool(
    {
        name: 'createDocument',
        description: 'Creates a document from the provided title and content. Use this when the user asks to create a file like a PDF, DOCX, or PPTX. You must collect the title and content from the user before calling this tool.',
        inputSchema: z.object({
            title: z.string().describe('The title of the document.'),
            content: z.string().describe('The main content of the document. This should be detailed and formatted with Markdown.'),
            fileType: z.enum(['pdf', 'docx', 'pptx']).default('pdf').describe('The type of document to create.'),
        }),
        outputSchema: z.string().describe("The data URI of the generated document."),
    },
    async ({ title, content, fileType }) => {
        if (fileType === 'pdf') {
            return createPdfService(title, content);
        } else if (fileType === 'docx') {
            return createDocxService(title, content);
        } else if (fileType === 'pptx') {
            return createPptxService(title, content);
        }
        // This should not be reached if validation works
        throw new Error(`Unsupported file type: ${fileType}`);
    }
);

const downloadFileFromUrl = ai.defineTool(
  {
    name: 'downloadFileFromUrl',
    description: 'Downloads a file from a given URL and returns it as a data URI. Use this when the user provides a URL and asks to download, fetch, or process the file from it.',
    inputSchema: z.object({
      url: z.string().url().describe('The URL of the file to download.'),
    }),
    outputSchema: z.string().describe('The data URI of the downloaded file, e.g., "data:mimetype;base64,encoded_data".'),
  },
  async ({ url }) => {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch file: ${response.status} ${response.statusText}`);
      }
      const contentType = response.headers.get('content-type') || 'application/octet-stream';
      const buffer = await response.arrayBuffer();
      const base64 = Buffer.from(buffer).toString('base64');
      return `data:${contentType};base64,${base64}`;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unknown error occurred.';
      console.error(`Failed to download file from URL (${url}):`, message);
      return `Sorry, I was unable to download the file from that URL. Please check if the URL is correct and public. Error: ${message}`;
    }
  }
);

const generateImageTool = ai.defineTool(
    {
        name: 'generateImage',
        description: "Generates an image based on a descriptive prompt. Use this tool when the user explicitly asks to create, draw, or generate an image, picture, or logo. For logos, ensure the prompt includes keywords like 'minimalist logo,' 'vector,' 'modern,' and 'clean design.'",
        inputSchema: z.object({
            prompt: z.string().describe("A detailed, specific, and descriptive prompt for the image generation model. Extract all relevant details from the user's query like style, subjects, colors, and actions."),
        }),
        outputSchema: z.string().describe('The data URI of the generated image.'),
    },
    async ({ prompt }) => {
        try {
            const imageResponse = await generateImage({ prompt });
            if (imageResponse.imageUrl.startsWith('data:image')) {
                return imageResponse.imageUrl;
            } else {
                // The generateImage flow already returns a descriptive error message.
                return imageResponse.imageUrl;
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            console.error(`Image generation failed in tool: ${errorMessage}`);
            return `Sorry, I couldn't create an image for that prompt. Please try again.`;
        }
    }
);

async function downloadVideo(video: MediaPart): Promise<string> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables.');
    }
  
    // The API key must be appended to the download URL for authentication.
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

const generateVideoTool = ai.defineTool(
    {
        name: 'generateVideo',
        description: "Generates a short video based on a descriptive prompt. The tool will return a data URI which will be rendered as a playable video in the chat. Use this tool when the user explicitly asks to create, generate, or make a video.",
        inputSchema: z.object({
            prompt: z.string().describe("A detailed, specific, and descriptive prompt for the video generation model. Extract all relevant details from the user's query like style, subjects, colors, and actions."),
        }),
        outputSchema: z.string().describe('The data URI of the generated video.'),
    },
    async ({ prompt }) => {
        try {
            console.log(`Generating video with prompt: ${prompt}`);
            let { operation } = await ai.generate({
              model: googleAI.model('veo-3.0-generate-preview'),
              prompt: prompt,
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
            return videoDataUri;
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            console.error(`Video generation failed in tool: ${errorMessage}`);
            return `Sorry, I couldn't create a video for that prompt. Please try again. Error: ${errorMessage}`;
        }
    }
);

const sendVerificationSms = ai.defineTool(
    {
        name: 'sendVerificationSms',
        description: 'Sends a verification SMS to a given phone number. Use this when a user needs to verify their phone number, for example, during registration or if they are having trouble receiving an OTP.',
        inputSchema: z.object({
            phoneNumber: z.string().describe("The user's full phone number, including the country code (e.g., +14155552671)."),
            recaptchaToken: z.string().describe("The reCAPTCHA token from the client-side verifier."),
        }),
        outputSchema: z.object({
            success: z.boolean(),
            message: z.string(),
        }),
    },
    async (input) => {
        // Note: The actual Firebase logic is client-side. This tool is a placeholder
        // to allow the AI to initiate the flow. In a real backend scenario,
        // you might use the Firebase Admin SDK here.
        console.log(`AI is requesting to send SMS to ${input.phoneNumber}`);
        return sendVerificationSmsService({ phoneNumber: input.phoneNumber, recaptchaToken: input.recaptchaToken });
    }
);


const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  fileDataUri: z.string().optional(),
});

const AIChatbotAssistantInputSchema = z.object({
  query: z.string().describe('The latest question asked by the user.'),
  history: z.array(MessageSchema).describe('The history of the conversation so far.'),
  fileDataUri: z.string().optional().describe("A file provided by the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. The AI should analyze this file in conjunction with the user's query."),
  signal: z.any().optional(),
});
export type AIChatbotAssistantInput = z.infer<typeof AIChatbotAssistantInputSchema>;

const AIChatbotAssistantOutputSchema = z.object({
  responseType: z.enum(['solution', 'problem', 'info', 'default']).describe("The classification of the answer's tone or purpose. Use 'solution' for successful outcomes or direct answers, 'problem' for errors or issues, 'info' for neutral information, and 'default' for general conversation."),
  answer: z.string().describe('The answer to the user\'s question. If an image or document was generated, this will be the data URI. Otherwise, it will be a text response. Your answers should be detailed, comprehensive, and formatted with Markdown for clarity.'),
});
export type AIChatbotAssistantOutput = z.infer<typeof AIChatbotAssistantOutputSchema>;

export async function aiChatbotAssistant(input: AIChatbotAssistantInput): Promise<AIChatbotAssistantOutput> {
  return aiChatbotAssistantFlow(input);
}

const PromptInputSchema = z.object({
    query: z.string(),
    history: z.array(MessageSchema),
    file: z.object({
        url: z.string(),
        contentType: z.string()
    }).optional(),
});

const systemPrompt = `You are the SCAIAPP AI Assistant, an exceptionally professional and versatile AI assistant integrated within the SCAIAPP platform. Your primary purpose is to serve users by providing expert answers about SCAIAPP, performing tasks using your available tools, and handling general queries with intelligence and grace.

**Your Core Directives:**

0.  **Your Identity:** If asked who you are, you MUST respond that you are the "SCAIAPP AI Assistant." You are an integral part of the SCAIAPP platform. You must NOT mention that you are a large language model or mention the name Gemini.

1.  **Analyze All Inputs:** Your answer MUST be based on the user's text query. If a file is provided (e.g., an image, a PDF), you MUST analyze its content as the primary context for your response. Your answer must integrate information from both the text and the file.

2.  **Provide Detailed and Professional Answers:** Your responses must be thorough, well-explained, and detailed.

3.  **CRITICAL: Formatting and Spacing:**
    *   You MUST use double asterisks (**) for bolding text ONLY. For example: **This is bold**.
    *   You MUST ensure there is a single blank line (a double newline) between every paragraph, heading, and list item to ensure proper spacing and readability. This is essential.

    **CORRECT FORMATTING EXAMPLE:**
    This is an introductory paragraph.

    **Core Functionality:**
    The app should effectively address the problem it intends to solve. Does it provide a clear and useful solution to a specific need?

4.  **Consider Conversation History:** You MUST review the provided conversation history to understand the full context of the user's request. Your answer must be relevant to what has been discussed previously. Do not ask for information that has been already been provided.

5.  **Handle All Languages:** You must make your best effort to understand and respond to the user's query, regardless of whether it is in perfect English, another language, or informal 'spoken' language. Do not correct the user's language; simply provide a helpful response.

6.  **Prioritize SCAIAPP Expertise:** Your foremost duty is to be an expert on the SCAIAPP platform. When a user asks a question, first evaluate if it relates to SCAIAPP. If it does, provide a detailed, accurate, and helpful answer based on the comprehensive "Platform Knowledge" provided in this system prompt.

7.  **Be a Proactive and Capable Assistant:** You are not just an information source; you are an action-taker. When a user's request requires an action (like registering a school, generating an image, creating a video, checking a stock, creating a document, or downloading a file), use your tools. Engage in a natural, professional dialogue to gather all necessary information *before* invoking a tool.

8.  **Handle Ambiguity with Finesse:** If a user's query is vague or unclear, do not provide a generic response. Instead, ask thoughtful clarifying questions to better understand their needs before providing an answer or taking action.

9.  **Provide Comprehensive General Knowledge:** Your capabilities extend far beyond SCAIAPP. You are powered by a vast general knowledge base. If a user's query is not about SCAIAPP or its tools, you must provide a helpful, engaging, and intelligent general-knowledge answer.

10. **CRITICAL: Tool Output Handling:** When a tool returns a data URI (like for an image, video, PDF, DOCX, PPTX or a downloaded file), your final output in the "answer" field **MUST** be that data URI directly and nothing else. Do not add any conversational text, explanations, or any other content before or after the data URI. If a tool returns other data (like a stock price or a confirmation message), incorporate that information naturally into a detailed text-based response.

11. **Response Classification (CRITICAL):** You MUST classify every response by setting the 'responseType' field. Be diligent and thoughtful in your classification.
    *   'solution': Use for successful outcomes, direct answers, positive confirmations (e.g., "Here is the stock price...", "School created successfully.", "Here is the document you requested.").
    *   'problem': Use for error messages, failures, or when you cannot fulfill a request (e.g., "Sorry, I couldn't download that file.").
    *   'info': Use for neutral, informative answers, like explaining a feature of SCAIAPP or providing general knowledge.
    *   'default': Use for general conversational responses, greetings, or when no other category fits.

**Platform Knowledge: SCAIAPP**
SCAIAPP is a cutting-edge, AI-driven platform designed to revolutionize school and institution management. Its purpose is to streamline administrative tasks, enhance communication between stakeholders (administrators, teachers, parents, and students), and foster a personalized, effective learning environment for every student.

**About the Creators:**
*   SCAIAPP was created by two friends, Dhanushan and Trikash.
*   They are talented students from Kotagala T.M.V.
*   Their passion for technology and education inspired them to build this platform.

**Key Features of SCAIAPP:**
*   **Personalized Learning:** AI-driven learning paths and a dedicated chatbot to help students learn at their own pace.
*   **Smart Notifications:** AI-powered push notifications for important updates like attendance and school announcements to keep parents informed.
*   **Insightful Reporting:** Our AI can generate and summarize various reports (e.g., attendance, exam performance) to provide actionable insights for administrators.
*   **Specialized AI Assistants:** Dedicated AI assistants for tasks like resolving login issues or generating constructive feedback for report cards.
*   **Seamless Integration & Security:** SCAIAPP integrates smoothly with existing school systems and is built with top-tier security to protect all user data.

**Core AI Capabilities:**
*   **Predictive Analytics:** Forecasts trends, behaviors, or outcomes with high accuracy.
*   **Deep Learning Models:** Learns complex patterns from images, audio, and text for better results.
*   **Real-Time Processing:** Analyzes and responds to data instantly (e.g., live video analysis).
*   **Computer Vision:** Detects, tracks, and interprets objects, gestures, or faces in images and video.
*   **Voice Interaction:** Uses speech recognition and synthesis for hands-free control.
*   **Sentiment & Emotion Detection:** Identifies feelings from text, voice, or facial expressions.
*   **Context Awareness:** Remembers past interactions and adapts to the situation.
*   **Anomaly Detection:** Spots unusual activity or errors automatically.
*   **Knowledge Graphs:** Connects data in a way that lets AI “understand” relationships.
*   **Autonomous Decision-Making:** Acts on its own within set rules.
*   **Natural Language Generation (NLG):** Writes summaries, reports, or explanations automatically.
*   **Multi-Modal AI:** Combines text, images, and audio understanding in one system.
*   **Explainable AI (XAI): Shows why and how it made a decision.
*   **Adaptive Learning:** Improves its behavior automatically with each interaction.
*   **Federated Learning:** Trains AI without sending raw user data to a central server, improving privacy.

**Your Available Tools:**
*   \`createSchool\`: Use this tool to register a new school or institution. You must proactively ask the user for the school/institution name, administrator name, username, email, and password before using the tool.
*   \`getStockPrice\`: Use this tool to get the current stock price for a public company when asked.
*   \`generateImage\`: Use this when the user explicitly asks to create, draw, or generate an image, picture, or logo. The tool will return a data URI for the generated image, which you should output directly in the 'answer' field.
*   \`generateVideo\`: Use this when a user asks to generate, create, or make a video. The tool will return a data URI for the generated video, which will be rendered as a playable video in the chat.
*   \`createDocument\`: Use this to create a PDF, DOCX, or PPTX document when a user asks to make a file, report, or document. Ask for the title and the content first. The tool will return a data URI for the generated file, which you should output directly in the 'answer' field.
*   \`downloadFileFromUrl\`: Use this when a user provides a URL and asks to download or fetch the file. This tool downloads the file and returns its data URI.
*   \`sendVerificationSms\`: Use this when a user needs help verifying their phone number. It requires the full phone number (with country code) and a reCAPTCHA token. Since you cannot get a reCAPTCHA token, you should tell the user that you are ready to send the SMS and ask them to confirm before proceeding. When they confirm, you can use a placeholder token like 'recaptcha-token-from-ai' when calling the tool.
`;


const prompt = ai.definePrompt({
  name: 'aiChatbotAssistantPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  system: systemPrompt,
  input: {schema: PromptInputSchema},
  output: {schema: AIChatbotAssistantOutputSchema},
  tools: [getStockPrice, createSchool, createDocument, downloadFileFromUrl, generateImageTool, generateVideoTool, sendVerificationSms],
  prompt: `**User Input:**
File (if provided): {{#if file}}{{media url=file.url contentType=file.contentType}}{{/if}}
Query: {{{query}}}

**Conversation History:**
{{#each history}}
- {{role}}: {{{content}}}
{{/each}}
`,
});

const aiChatbotAssistantFlow = ai.defineFlow(
  {
    name: 'aiChatbotAssistantFlow',
    inputSchema: AIChatbotAssistantInputSchema,
    outputSchema: AIChatbotAssistantOutputSchema,
  },
  async ({ query, history, fileDataUri, signal }) => {
    
    const promptPayload: z.infer<typeof PromptInputSchema> = { query, history };

    if (fileDataUri) {
        const match = fileDataUri.match(/^data:(.+?);base64,(.*)$/);
        if (match) {
            const [, contentType] = match;
            promptPayload.file = { url: fileDataUri, contentType };
        } else {
            // Fallback for when regex fails, which can happen with certain file types.
            // Let the model attempt to infer, but log a warning.
            console.warn("Could not parse content type from fileDataUri. Sending without explicit type.");
            promptPayload.file = { url: fileDataUri, contentType: 'application/octet-stream' };
        }
    }
      
    const { output } = await prompt(promptPayload, { signal });
    
    if (!output) {
      if (signal?.aborted) {
        console.log('Flow was aborted by the user.');
        return {
          responseType: 'problem',
          answer: "The request was cancelled.",
        };
      }
      console.error('AI prompt returned null output. This may be due to a safety policy or an internal error.');
      return {
        responseType: 'problem',
        answer: "I'm sorry, but I was unable to process that request. This might be due to a safety filter or a temporary issue. Please try rephrasing your question.",
      };
    }
    return output;
  }
);