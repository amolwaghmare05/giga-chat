import { createGroq } from '@ai-sdk/groq';
import { streamText, convertToModelMessages } from 'ai';

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages = [] } = await req.json();

  const coreMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: groq('llama-3.1-8b-instant'),
    messages: coreMessages,
  });

  return result.toUIMessageStreamResponse();
}
