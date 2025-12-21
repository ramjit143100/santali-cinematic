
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
    const { task, payload } = JSON.parse(event.body || '{}');

    if (!task || !payload) {
        return { statusCode: 400, body: JSON.stringify({ error: 'Missing task or payload in request body' }) };
    }
    
    if (task === 'metadata') {
        const { title, type } = payload;
        if (!title || !type) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: 'Missing title or type in payload for metadata task' }),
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
                body: text,
            };
        } else {
            throw new Error("Empty response from Gemini API for metadata task");
        }

    } else if (task === 'search') {
        const { query, contentList } = payload;
        if (!query || !contentList) {
            return { statusCode: 400, body: JSON.stringify({ error: 'Missing query or contentList for search task' }) };
        }

        const prompt = `From the provided list of content, find the items that best match the user's search query: "${query}". Analyze the titles, descriptions, and categories.
        Content list: ${JSON.stringify(contentList)}
        
        Return a JSON array containing only the IDs of the matching content, ordered by relevance (most relevant first). If no content matches, return an empty array.`;
        
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            }
        });

        const text = response.text;
        if (text) {
            return {
                statusCode: 200,
                headers: { "Content-Type": "application/json" },
                body: text,
            };
        } else {
             // Return an empty array if Gemini gives no response, as per instructions.
            return {
                statusCode: 200,
                headers: { "Content-Type": "application/json" },
                body: "[]",
            };
        }

    } else {
        return { statusCode: 400, body: JSON.stringify({ error: 'Invalid task specified' }) };
    }

  } catch (error) {
    console.error("Error in Netlify function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to process request in the API." }),
    };
  }
};
