import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getRestaurantData() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Find details for Kilimanjaro USA restaurant, including its address, menu highlights, and vibe.",
      config: {
        tools: [{ googleMaps: {} }],
      },
    });
    return response;
  } catch (error) {
    console.error("Error fetching restaurant data:", error);
    return null;
  }
}
