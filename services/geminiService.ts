
import { Content } from '../types';

export const generateContentMetadata = async (title: string, type: 'movie' | 'series') => {
  try {
    const response = await fetch('/.netlify/functions/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ task: 'metadata', payload: { title, type } }),
    });

    if (!response.ok) {
      const errorBody = await response.json();
      throw new Error(errorBody.error || `Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Error calling Netlify function for metadata:", error);
    return null;
  }
};

export const performAiSearch = async (query: string, contentList: {id: string; title: string; description: string; category: string}[]): Promise<string[] | null> => {
  try {
    const response = await fetch('/.netlify/functions/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ task: 'search', payload: { query, contentList } }),
    });

    if (!response.ok) {
      const errorBody = await response.json();
      throw new Error(errorBody.error || `Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Error calling AI Search function:", error);
    return null;
  }
};
