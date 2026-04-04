'use server';

/**
 * @fileOverview Generates conversational responses to user messages, incorporating memory of past interactions.
 *
 * - intelligentReply - A function that generates a conversational response based on the conversation history.
 * - IntelligentReplyInput - The input type for the intelligentReply function.
 * - IntelligentReplyOutput - The return type for the intelligentReply function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentReplyInputSchema = z.object({
  message: z.string().describe('The current message from the user.'),
  chatHistory: z.array(z.object({role: z.enum(['user', 'assistant']), content: z.string()})).describe('The past chat history between the user and the AI.'),
});
export type IntelligentReplyInput = z.infer<typeof IntelligentReplyInputSchema>;

const IntelligentReplyOutputSchema = z.object({
  reply: z.string().describe('The AI generated reply to the user message.'),
});
export type IntelligentReplyOutput = z.infer<typeof IntelligentReplyOutputSchema>;

export async function intelligentReply(input: IntelligentReplyInput): Promise<IntelligentReplyOutput> {
  return intelligentReplyFlow(input);
}

const intelligentReplyFlow = ai.defineFlow(
  {
    name: 'intelligentReplyFlow',
    inputSchema: IntelligentReplyInputSchema,
    outputSchema: IntelligentReplyOutputSchema,
  },
  async ({message, chatHistory}) => {
    const history = chatHistory.map(msg => ({
      role: (msg.role === 'assistant' ? 'model' : 'user') as 'model' | 'user',
      content: [{ text: msg.content }],
    }));

    const llmResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      messages: history,
      prompt: message,
    });
    
    const output = llmResponse.text;
    if (!output) {
      throw new Error('No output generated');
    }
    
    return { reply: output };
  }
);
