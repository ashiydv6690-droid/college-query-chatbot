import { GoogleGenAI, Chat } from "@google/genai";

// Store the chat instance in the module scope to maintain conversation history.
let chat: Chat | null = null;

/**
 * Initializes a new chat session with the Gemini API.
 * This function is called only when a chat session is needed and one doesn't already exist.
 */
function initializeChat(): Chat {
  const API_KEY = process.env.API_KEY;

  if (!API_KEY) {
    // This is a safeguard; the primary check is in sendMessageToGemini.
    throw new Error("API Key not found. Please set the API_KEY environment variable.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // Create a new chat instance and store it in the module-level variable.
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are a friendly and knowledgeable AI assistant for a prestigious university. 
      Your role is to answer student queries about admissions, courses, faculty, campus events, and student life.
      Keep your answers concise, helpful, and maintain a professional yet approachable tone.
      When asked about something you don't know, politely state that the information is not available.
      `,
    },
  });

  return chat;
}

/**
 * Sends a message to the Gemini API and returns the response.
 * It ensures that a chat session is initialized before sending the message.
 * @param message The user's message to send.
 * @returns A promise that resolves to the bot's response string.
 */
export const sendMessageToGemini = async (message: string): Promise<string> => {
  // First, verify that the API key is available.
  if (!process.env.API_KEY) {
    return "API Key is not configured. Please check the environment variables.";
  }

  try {
    // Get the existing chat session or create a new one.
    const chatSession = chat ?? initializeChat();
    const response = await chatSession.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    
    // Reset the chat instance in case of an error (e.g., network issue, invalid key).
    // This allows the app to try re-initializing on the next message.
    chat = null; 

    return "I'm sorry, I'm having trouble connecting to my knowledge base. Please try again later.";
  }
};
