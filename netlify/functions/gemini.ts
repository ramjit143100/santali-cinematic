
import { GoogleGenAI, Type } from "@google/genai";
import type { Handler } from "@netlify/functions";

// Securely access the API key from Netlify's environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not defined in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const { title, type } = JSON.parse(event.body || '{}');

    if (!title || !type) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing title or type in request body' }),
      };
    }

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
        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            // The response from Gemini is already a JSON string, so we pass it directly.
            body: text,
        };
    } else {
        throw new Error("Empty response from Gemini API");
    }

  } catch (error) {
    console.error("Error in Netlify function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to generate metadata from the API." }),
    };
  }
};
