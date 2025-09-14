import { config } from 'dotenv';
config();

import '@/ai/flows/ai-login-assistant.ts';
import '@/ai/flows/ai-powered-push-notifications.ts';
import '@/ai/flows/report-card-feedback.ts';
import '@/ai/flows/ai-report-summarization.ts';
import '@/ai/flows/ai-chatbot-assistant.ts';
import '@/ai/flows/ai-personalized-learning-paths.ts';
import '@/ai/flows/generate-image-flow.ts';
import '@/ai/flows/generate-video-flow.ts';
import '@/ai/flows/tts-flow.ts';
import '@/ai/flows/improve-prompt-flow.ts';
import '@/services/docx.ts';
import '@/services/pptx.ts';
import '@/ai/flows/ai-school-name-summarizer.ts';
import '@/ai/flows/sms-verification-flow.ts';