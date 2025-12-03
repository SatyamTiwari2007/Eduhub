import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// Using process.env.API_KEY as per instructions
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateStudyPlan = async (subject: string, chapters: string[]): Promise<string> => {
  if (!apiKey) return "API Key not configured. Unable to generate study plan.";

  try {
    const prompt = `
      Create a concise 3-day study plan for the subject "${subject}".
      The chapters to cover are: ${chapters.join(', ')}.
      
      Format the output as a clean, HTML-friendly string (using bolding or lists, but not full markdown blocks) suitable for display in a React component.
      Focus on key concepts for each day.
      Keep it encouraging and structured.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate plan.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't generate a study plan right now. Please try again later.";
  }
};

export const askAITutor = async (question: string, context: string): Promise<string> => {
  if (!apiKey) return "API Key not configured.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Context: You are an expert engineering tutor helping a student with the subject: ${context}.
      
      Student Question: ${question}
      
      Answer concisely (under 100 words) and clearly. Explain as if speaking to an undergraduate student.`,
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI Tutor.";
  }
};