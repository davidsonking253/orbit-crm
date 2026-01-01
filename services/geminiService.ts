import { GoogleGenAI } from "@google/genai";
import { Client } from '../types';

export const generateFollowUpDraft = async (client: Client, tone: 'formal' | 'casual' | 'urgent'): Promise<string> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("Orbit AI: API Key not found in environment.");
    // Simulate delay for consistent UX
    await new Promise(resolve => setTimeout(resolve, 600));
    return "[System] AI Assistant is offline. Please configure API_KEY.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      You are an expert freelancer assistant. Write a short, effective follow-up message to a client.
      
      Client Name: ${client.name}
      Company: ${client.company || 'N/A'}
      Last Contact: ${client.lastContactDate ? new Date(client.lastContactDate).toLocaleDateString() : 'Never'}
      Context: We haven't spoken in a while. I want to check in on their projects and offer my services.
      Tone: ${tone}
      
      Keep it under 100 words. Do not include subject lines or placeholders like [Your Name]. Just the body text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "I drafted a message but it seems blank. Please try generating again.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a little trouble connecting to the creative engine right now. Please try again in a few minutes.";
  }
};