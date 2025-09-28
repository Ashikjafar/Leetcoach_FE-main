import { GoogleGenAI } from "@google/genai";

// Use your API key
const API_KEY = "AIzaSyD4Xx-YourRealKeyHere"; // temp hardcode for testing

const ai = new GoogleGenAI({ apiKey: API_KEY });

let chat: any = null;

const initializeChat = () => {
  if (!chat) {
    chat = ai.chats.create({
      model: "gemini-1.5-flash", // a model supported by your version
      config: {
        systemInstruction:
          "You are LeetCoach, an AI assistant for coding interview prep. Be concise and helpful.",
      },
    });
  }
  return chat;
};

export const sendMessageToAI = async (message: string) => {
  try {
    const chatSession = initializeChat();
    const response = await chatSession.sendMessage({ message });
    return response.text;
  } catch (err) {
    console.error("Error sending message:", err);
    return "Error occurred";
  }
};
