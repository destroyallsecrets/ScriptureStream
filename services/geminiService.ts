import { GoogleGenAI, Type } from "@google/genai";
import { TerminalLog } from "../types";

// Initialize the client. 
// NOTE: In a real production app, this key should be proxied via a backend.
// For this demo, we assume process.env.API_KEY is injected by the bundler/environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_NAME = "gemini-2.5-flash-latest"; 

export const generateSEO = async (
  title: string, 
  contentDescription: string
): Promise<{ title: string; description: string; tags: string[] }> => {
  
  if (!process.env.API_KEY) {
      // Fallback if no key provided for demo purposes
      return {
          title: `Optimized: ${title}`,
          description: `This is an AI generated description based on: ${contentDescription}. (Add API Key for real results)`,
          tags: ['bible', 'study', 'placeholder']
      };
  }

  try {
    const prompt = `
      Act as an SEO expert for a Bible Study video platform.
      Optimize the following video metadata.
      Input Title: ${title}
      Input Content/Notes: ${contentDescription}
      
      Return JSON with keys: title (optimized), description (engaging, max 2 sentences), tags (array of 5-10 strings).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Using fast model for tool
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "description", "tags"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response");
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("SEO Gen Error:", error);
    return { title, description: contentDescription, tags: [] };
  }
};

export const runTerminalCommand = async (
  command: string, 
  history: TerminalLog[]
): Promise<string> => {
    if (!process.env.API_KEY) return "Error: API_KEY not found in environment.";

    // Simple context building
    const context = history.slice(-5).map(h => `${h.type === 'input' ? 'User' : 'System'}: ${h.content}`).join('\n');

    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `
            You are a system admin CLI for 'ScriptureStream'. 
            Respond to the following command concisely as if you were a linux terminal or a helpful AI assistant residing in the terminal.
            
            Context:
            ${context}

            User Command: ${command}
            `
        });
        return response.text || "";
    } catch (e) {
        return "Error executing command: " + (e as Error).message;
    }
};
