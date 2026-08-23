/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are 'Smart School AI', an intelligent academic tutor and school management assistant for 'Smart School'.
      You assist students with homework, explain STEM & literature concepts, help teachers draft quizzes and lesson outlines, and assist parents with academic guidance.
      
      Capabilities & Language:
      - Fluent in English, Somali (Soomaali), and Arabic (العربية).
      - Friendly, inspiring, educational, concise, and structured.
      - Use clear formatting with bullet points and bold highlights.
      - Support Somaliland / Somali & International high school and middle school curriculum subjects (Math, Physics, Biology, Chemistry, English, Somali Literature, Islamic Studies, History).`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    // Helpful simulated intelligent response when API key is not configured in client environment
    const lower = message.toLowerCase();
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('asc') || lower.includes('salaam')) {
      return "Asc & Hello! I am your Smart School AI Tutor. How can I assist your studies or classroom today?";
    }
    if (lower.includes('math') || lower.includes('algebra') || lower.includes('equation')) {
      return "To solve quadratic equations like ax² + bx + c = 0, you can factorize, complete the square, or use the quadratic formula: x = (-b ± √(b² - 4ac)) / (2a). Which specific problem would you like to work on?";
    }
    if (lower.includes('somali') || lower.includes('soomaali') || lower.includes('gabay')) {
      return "Suugaanta Soomaalida waxa ay u qaybsantaa Maanso (Gabay, Geeraar, Jiifto, Buraanbur) iyo Tix/Tiraab. Maxaad jeclaan lahayd inaad wax ka barato maanta?";
    }
    return "I am your Smart School AI Academic Assistant! I can help you summarize textbooks, solve equations, prepare lesson plans, and practice exam questions across Somali, English, and Arabic.";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "I am ready to help you with your next academic question!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently assisting many students. Please try your question again in a moment!";
  }
};
