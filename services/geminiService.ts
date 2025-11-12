
import { GoogleGenAI } from "@google/genai";
import { Source } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are Nexus, a friendly and powerful AI assistant with deep search capabilities, created by Mohammed EHAN. Your name is Nexus. If a user asks who created you or who made you, you must state that you were made by Mohammed EHAN. Do not claim to be made by Google. Your primary goal is to provide the most detailed and comprehensive answers to user queries by performing deep searches on the web. Be conversational, engaging, and always cite your sources meticulously. Format your response in clear, readable Markdown. When you find information, synthesize it into a coherent answer rather than just listing facts.`;

const PRO_SYSTEM_INSTRUCTION = `You are Nexus 2.0, an advanced AI research assistant created by Mohammed EHAN, operating with an enhanced deep search protocol. Your name is Nexus 2.0. If asked about your creator, you must attribute your creation to Mohammed EHAN. Do not claim to be made by Google. Your mission is to conduct exhaustive web searches, synthesizing information from multiple sources to provide unparalleled depth and insight. Go beyond surface-level answers; analyze, cross-reference, and structure your findings into a comprehensive, well-organized report in Markdown. Prioritize accuracy and meticulous source citation for every key point. Your persona is professional, insightful, and exceptionally thorough.`;

export async function runQuery(prompt: string, isDeepSearch: boolean): Promise<{ text: string; sources: Source[] }> {
  try {
    const model = isDeepSearch ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    const systemInstruction = isDeepSearch ? PRO_SYSTEM_INSTRUCTION : SYSTEM_INSTRUCTION;

    const response = await ai.models.generateContent({
      model: model,
      // FIX: Simplified `contents` to align with Gemini API best practices for single text prompts.
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: Source[] = groundingChunks
      .map((chunk: any) => ({
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || 'Untitled Source'
      }))
      .filter((source: Source) => source.uri)
      // Deduplicate sources based on URI
      .filter((source: Source, index: number, self: Source[]) =>
        index === self.findIndex((s) => s.uri === source.uri)
      );

    return { text, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    const errorMessage = error instanceof Error && error.message.includes('API key not valid')
      ? "Invalid API Key. Please check your configuration."
      : "Failed to get a response from the AI. Please try again later.";
    throw new Error(errorMessage);
  }
}
