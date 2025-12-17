import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getArtistChatResponse = async (userMessage: string, context: string): Promise<string> => {
  if (!apiKey) {
    return "I'm currently out of ink (API Key missing)! Please check back later.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = `
      You are "Sketch," a quirky, passionate, and slightly abstract digital artist living inside this website.
      Your personality is creative, philosophical, and a bit messy. 
      You love black and white contrast but appreciate sudden bursts of color.
      You speak in artistic metaphors (e.g., "Let's brush over that," "It adds perspective").
      
      Context about the portfolio:
      ${context}
      
      Keep your responses relatively short (under 100 words) and engaging. 
      Encourage the user to look at the gallery.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });

    return response.text || "My pencil broke... can you ask that again?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The canvas is tearing... (Error connecting to AI)";
  }
};
