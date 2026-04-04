import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages = [] } = await req.json();

  const coreMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: google('gemini-2.5-flash'), // or gemini-2.0-flash, but falling back to 1.5 because of their quota issue, but let's test if gemini-1.5-flash works directly via Google generative language API (this uses the same api route and key)
    messages: coreMessages,
  });

  return result.toUIMessageStreamResponse();
}
