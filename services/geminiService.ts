import { GoogleGenAI, Type } from "@google/genai";
import { AgentResponse } from '../types';

export const analyzeRequest = async (userInput: string): Promise<AgentResponse> => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return {
            perception: "Detected text input via user interface.",
            memory: "Accessed local session simulation context.",
            reasoning: "Determined this is a demo environment. Proceeding with mock response.",
            action: "Rendering mock output to DOM.",
            final_output: "This is a simulated response because no API key was detected. Please check your configuration."
        };
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Act as an AI architecture simulator.
      Analyze the following user input: "${userInput}"
      
      1. First, break down the INTERNAL process across 4 layers (Perception, Memory, Reasoning, Action). Describe strictly what the system is doing internally (e.g., "Parsing JSON", "Querying Vector DB", "Calculating route").
      2. Then, provide the FINAL OUTPUT. This is the actual natural language answer or result the user would see on their screen (e.g., "I have booked your flight for Tuesday.").

      Return the response in JSON format with these exact keys:
      - perception: Internal process description.
      - memory: Internal process description.
      - reasoning: Internal process description.
      - action: Internal technical execution description (e.g., "Calling API endpoint").
      - final_output: The actual response text presented to the user.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            perception: { type: Type.STRING },
            memory: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            action: { type: Type.STRING },
            final_output: { type: Type.STRING }
          },
          required: ["perception", "memory", "reasoning", "action", "final_output"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AgentResponse;

  } catch (error) {
    console.error("Error analyzing request:", error);
    return {
      perception: `Error processing input: "${userInput}"`,
      memory: "System context unavailable.",
      reasoning: "Fallback protocol initiated.",
      action: "Error logged to console.",
      final_output: "I apologize, but I encountered an error processing your request. Please try again."
    };
  }
};