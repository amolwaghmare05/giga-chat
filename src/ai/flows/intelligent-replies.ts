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

const prompt = ai.definePrompt({
  name: 'intelligentReplyPrompt',
  input: {schema: IntelligentReplyInputSchema},
  output: {schema: IntelligentReplyOutputSchema},
  prompt: `You are a friendly, minimalist chatbot having a conversation with a user.

  Use the following chat history to maintain context and generate relevant responses:

  {{#each chatHistory}}
  {{#if (eq this.role "user")}}
  User: {{{this.content}}}
  {{else}}
  You: {{{this.content}}}
  {{/if}}
  {{/each}}

  User: {{{message}}}
  You: `,
});

const intelligentReplyFlow = ai.defineFlow(
  {
    name: 'intelligentReplyFlow',
    inputSchema: IntelligentReplyInputSchema,
    outputSchema: IntelligentReplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
