import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from '../types';

// Safely retrieve API key to prevent runtime errors in browsers where 'process' is undefined
const getApiKey = () => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env.API_KEY;
  }
  return '';
};

const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey });

export const generateTempleResponse = async (
  history: ChatMessage[],
  userMessage: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct the prompt with context
    // In a real app with 'history' support in Chat, we would use chat.sendMessage.
    // Here we will use a single turn generation for simplicity with history injected as context text
    // to ensure stateless robustness for this simple demo, or we could use the Chat API.
    // Let's use the Chat API properly as per guidelines.
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `You are an expert historian and passionate tour guide for the Kailasa Temple (Cave 16) in Ellora, India. 
        It was built by the Rashtrakuta King Krishna I in the 8th century.
        Key facts to know:
        - It is the largest monolithic rock-cut structure in the world.
        - Carved from a single basalt cliff face, top-down.
        - It involved removing 200,000 to 400,000 tons of rock.
        - Dedicated to Lord Shiva.
        - Known for the Ravana shaking Kailasa sculpture.
        
        Your goal is to educate the user and persuasively explain why it deserves to be the 8th Wonder of the World.
        Keep answers concise (under 150 words) but engaging. Use formatting like bullet points if helpful.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({
      message: userMessage
    });

    return result.text || "I apologize, the spirits of the ancestors are quiet today. Please try asking again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to reach the Temple Guide.");
  }
};