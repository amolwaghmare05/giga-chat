'use server';

import { intelligentReply, type IntelligentReplyInput } from "@/ai/flows/intelligent-replies";

export async function sendMessageAction(input: IntelligentReplyInput): Promise<{ reply: string } | { error: string }> {
  try {
    const response = await intelligentReply(input);
    if (!response.reply) {
      return { error: "The AI returned an empty reply. Please check the flow." };
    }
    return { reply: response.reply };
  } catch (e: any) {
    console.error("Error in sendMessageAction:", e);
    // Return a more detailed error message
    return { error: `An error occurred while communicating with the AI: ${e.message}` };
  }
}
