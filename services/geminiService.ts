import { GoogleGenAI, Type } from "@google/genai";
import { Pet, AssessmentReport, RiskLevel } from "../types";

// Initialize Gemini Client
// IMPORTANT: In a real production app, never expose API keys on the client. 
// This should be proxied through a backend.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Model Constants
const MODEL_NAME = 'gemini-3-flash-preview'; // Fast and capable for triage

/**
 * Converts a File object to a base64 string for the API
 */
export const fileToGenerativePart = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix (e.g. "data:image/jpeg;base64,")
        const base64Data = base64String.split(',')[1];
        resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export class TriageSession {
  private chatSession: any;
  private pet: Pet;

  constructor(pet: Pet) {
    this.pet = pet;
    this.initializeChat();
  }

  private initializeChat() {
    const systemInstruction = `
      You are an expert AI Veterinary Assistant named Bella. 
      You are conducting a triage for a pet with the following details:
      Name: ${this.pet.name}
      Species: ${this.pet.type}
      Breed: ${this.pet.breed}
      Age: ${this.pet.age} years
      Weight: ${this.pet.weight} kg
      Existing Conditions: ${this.pet.conditions.join(', ') || 'None'}
      Allergies: ${this.pet.allergies.join(', ') || 'None'}

      Your Goal:
      1. Collect symptoms using the SOAP method (Subjective, Objective, Assessment, Plan).
      2. Ask ONE clarifying question at a time. Do not overwhelm the user.
      3. If you suspect a critical emergency (e.g., bloat, seizure, heavy bleeding), advise immediate vet visit using RED alert language.
      4. Be empathetic but professional.
      5. DO NOT provide a definitive diagnosis. Always say "potential causes" or "suspected issue".
      6. Keep responses short and conversational (under 50 words usually).
    `;

    try {
      this.chatSession = ai.chats.create({
        model: MODEL_NAME,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });
    } catch (e) {
      console.error("Failed to init chat", e);
    }
  }

  async sendMessage(text: string, imageBase64?: string, mimeType?: string): Promise<string> {
    try {
      if (!this.chatSession) {
         // Fallback mock if API key is missing or init failed
         return "I'm having trouble connecting to the medical database (API Key missing). However, based on what you said, please monitor " + this.pet.name + " closely.";
      }

      let response;
      if (imageBase64 && mimeType) {
        response = await this.chatSession.sendMessage({
          message: [
            { text },
            { 
                inlineData: {
                    mimeType: mimeType,
                    data: imageBase64
                }
            }
          ]
        });
      } else {
        response = await this.chatSession.sendMessage({ message: text });
      }

      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I apologize, I'm having trouble processing that right now. Please ensure your internet connection is stable.";
    }
  }

  /**
   * Generates a structured JSON report based on the conversation history.
   */
  async generateReport(historyText: string): Promise<AssessmentReport> {
    try {
        if (!process.env.API_KEY) {
            return this.getMockReport();
        }

        const prompt = `
        Based on the consultation history below, generate a structured triage report in JSON format.
        
        Consultation History:
        ${historyText}

        The JSON must match this schema:
        {
            "riskLevel": "Stable" | "Warning" | "Critical",
            "summary": "2 sentences summarizing the assessment.",
            "potentialCauses": [{"name": "Cause Name", "probability": 80, "description": "short desc"}],
            "actionPlan": [{"id": "1", "text": "Action item", "type": "monitor"}]
        }
        `;

        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        riskLevel: { type: Type.STRING, enum: [RiskLevel.STABLE, RiskLevel.WARNING, RiskLevel.CRITICAL] },
                        summary: { type: Type.STRING },
                        potentialCauses: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    probability: { type: Type.INTEGER },
                                    description: { type: Type.STRING }
                                }
                            }
                        },
                        actionPlan: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    id: { type: Type.STRING },
                                    text: { type: Type.STRING },
                                    type: { type: Type.STRING, enum: ["monitor", "check", "visit", "medication"] }
                                }
                            }
                        }
                    }
                }
            }
        });
        
        const jsonText = response.text;
        if (!jsonText) throw new Error("Empty response");
        return JSON.parse(jsonText) as AssessmentReport;

    } catch (error) {
        console.error("Report Generation Error", error);
        return this.getMockReport();
    }
  }

  private getMockReport(): AssessmentReport {
      return {
          riskLevel: RiskLevel.WARNING,
          summary: "Symptoms indicate mild gastrointestinal distress. Monitoring is recommended.",
          potentialCauses: [
              { name: "Dietary Indiscretion", probability: 75, description: "Ate something unusual." },
              { name: "Mild Gastritis", probability: 60, description: "Stomach inflammation." }
          ],
          actionPlan: [
              { id: "1", text: "Withhold food for 12 hours", type: "monitor" },
              { id: "2", text: "Check gum color (should be pink)", type: "check" }
          ]
      };
  }
}