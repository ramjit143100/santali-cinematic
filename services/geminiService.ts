
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateContentMetadata = async (title: string, type: 'movie' | 'series') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate professional OTT metadata for a ${type} titled "${title}". 
                Include a compelling description (max 200 chars), a genre, a suggested rating (0-10), and duration.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            category: { type: Type.STRING },
            rating: { type: Type.NUMBER },
            duration: { type: Type.STRING },
            year: { type: Type.NUMBER }
          },
          required: ["description", "category", "rating", "duration", "year"]
        }
      }
    });

    const text = response.text;
    if (text) {
      try {
        return JSON.parse(text);
      } catch (e) {
        console.error("Gemini Error: Failed to parse JSON response.", e);
        console.error("Received text:", text);
        return null;
      }
    }
    console.error("Gemini Error: Response text was empty or undefined.");
    return null;
    
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};
