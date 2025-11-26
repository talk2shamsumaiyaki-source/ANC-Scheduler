
import { GoogleGenAI } from "@google/genai";

export const getAISuggestions = async (symptom: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API key is not configured.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Provide a few additional safe, non-medical comfort suggestions for a pregnant woman experiencing "${symptom}". Focus on home remedies and general well-being tips. Do not provide medical advice. Start your response directly with the suggestions. Format as a simple list with bullet points.`,
        config: {
            temperature: 0.7,
        }
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching AI suggestions:", error);
    return "Could not fetch suggestions at this time. Please try again later.";
  }
};
