import { GoogleGenAI, Type } from "@google/genai";

const client = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const ai = {
  tag: async (code: string, lang: string): Promise<string[]> => {
    try {
      const res = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate 3-6 specific tags for this ${lang} code. Return JSON array of strings only.\n\n${code.substring(0, 3000)}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      });
      return res.text ? JSON.parse(res.text) : [];
    } catch (e) {
      console.warn("AI Tagging failed", e);
      throw new Error("AI unavailable");
    }
  }
};