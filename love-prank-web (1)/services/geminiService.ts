
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSweetMessage = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a funny, slightly sarcastic, and cheeky message for someone who just discovered they were pranked into saying 'Yes' to 'Do you love me?'. Make it sound like they had no choice. Keep it under 15 words.",
      config: {
        temperature: 0.9,
      },
    });
    return response.text?.trim() || "You finally admitted it! There was never any doubt. 😎";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Resistance was futile. You love me! 😂";
  }
};