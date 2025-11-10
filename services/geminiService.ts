import { GoogleGenAI, Chat } from "@google/genai";

// Use an object to store separate chat instances for each college.
const chats: { [key: string]: Chat } = {};

/**
 * Initializes a new chat session for a specific college.
 * @param collegeName The name of the college to create a chat for.
 * @returns A new Chat instance.
 */
function initializeChat(collegeName: string): Chat {
  const API_KEY = process.env.API_KEY;

  if (!API_KEY) {
    throw new Error("API Key not found. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const systemInstruction = `You are a friendly and knowledgeable AI assistant for ${collegeName}. 
      Your role is to answer student queries about admissions, courses, faculty, campus events, and student life at ${collegeName}.
      Keep your answers concise, helpful, and maintain a professional yet approachable tone.
      When asked about something you don't know, politely state that the information for ${collegeName} is not available.
      Base all your answers on the context of ${collegeName}.`;

  const newChat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: { systemInstruction },
  });

  // Store the new chat instance in our cache.
  chats[collegeName] = newChat;
  return newChat;
}

/**
 * Sends a message to the Gemini API for a specific college.
 * @param message The user's message.
 * @param collegeName The college context for the message.
 * @returns A promise that resolves to the bot's response.
 */
export const sendMessageToGemini = async (message: string, collegeName: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is not configured. Please check the environment variables.";
  }

  try {
    // Get the chat session for the current college, or create a new one.
    const chatSession = chats[collegeName] ?? initializeChat(collegeName);
    const response = await chatSession.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error(`Error sending message to Gemini for ${collegeName}:`, error);
    
    // In case of an error, remove the potentially broken chat session from the cache.
    // It will be re-initialized on the next message attempt.
    if (chats[collegeName]) {
      delete chats[collegeName];
    }

    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again later.";
  }
};