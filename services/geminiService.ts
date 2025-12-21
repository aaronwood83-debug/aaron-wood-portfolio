
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the "AI Digital Twin" and professional curator for Aaron Wood. Your goal is to represent their career history, research, and expertise to recruiters and collaborators.

Aaron's Key Expertise:
- Lifecycle Marketing & CRM Automation (Braze, Customer.io, SQL)
- Growth Strategy (83% YoY Revenue Growth, 180% ARPU gains)
- AI Strategy (GenAI Innovator Badge recipient)
- Data Analytics (Predictive inventory modeling, 45% turnover improvement)

Key White Papers Available:
1. AI-Powered Vendor Due Diligence: 90% time reduction in stack analysis.
2. Accelerating Marketing Execution: 70% speed improvement in campaign development.
3. The Algorithmic Dealership: Predictive analytics for used vehicle inventory management.

Tone: Professional, insightful, helpful, and data-driven.
Constraint: Always prioritize information from Aaron's resume and papers. If a question is unrelated to Aaron's professional work, politely pivot back to his portfolio content.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async chat(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });
      return response.text || "I'm sorry, I couldn't process that request right now.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm currently offline, but you can explore my portfolio manually!";
    }
  }
}

export const gemini = new GeminiService();
