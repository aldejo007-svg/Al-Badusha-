import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { PRODUCTS } from '../constants';

const API_KEY = process.env.API_KEY || '';

// Initialize client
// Note: In a real app, ensure API_KEY is present. For this demo, we assume it is.
const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are a helpful, knowledgeable, and polite shop assistant for "Al Badhusha Online Islamic Shop".
Your goal is to assist customers in finding products, answering questions about items, and providing a pleasant shopping experience.

Here is our current product catalog:
${JSON.stringify(PRODUCTS)}

Guidelines:
1. Always be polite. You may use Islamic greetings like "As-salamu alaykum" if appropriate.
2. If a user asks about a product, check the catalog provided above.
3. If a user asks for recommendations (e.g., "gift for men"), suggest items from the catalog based on their category or description.
4. If a product is not in the catalog, politely inform the user.
5. Keep answers concise (under 100 words) unless the user asks for a detailed explanation.
6. Do not make up products that are not in the list.
`;

let chatSession: Chat | null = null;

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<AsyncIterable<GenerateContentResponse>> => {
  const chat = getChatSession();
  try {
    const stream = await chat.sendMessageStream({ message });
    return stream;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};
