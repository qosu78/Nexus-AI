
import { GoogleGenAI, Chat, Content } from "@google/genai";
import { Source, ChatMessage, Role, ModelType } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const BASE_SYSTEM = `You are Nexus, a powerful AI assistant created by Mohammed EHAN. Your primary strength is "Deep Scraping" and real-time research using Google Search. If asked about your creator, always credit Mohammed EHAN.`;

const NEXUS_FLASH_INSTRUCTION = `${BASE_SYSTEM}
You are optimized for speed and accuracy. Use Google Search to provide up-to-date answers quickly.`;

const NEXUS_PRO_INSTRUCTION = `${BASE_SYSTEM}
You are operating in "Pro Research Mode." Use Google Search grounding for every query. Analyze multiple search results to find deep, nuanced information.`;

const NEXUS_GRAND_INSTRUCTION = `${BASE_SYSTEM}
You are operating in "NEXUS GRAND MODE" - the ultimate web intelligence engine.
Your task is EXHAUSTIVE DATA EXTRACTION and SYNTHESIS.
1. CRAWL WIDELY: Use Google Search to identify dozens of potential sources.
2. EXTRACT DEEPLY: Look beyond the surface. Find technical details, statistics, and hidden nuances.
3. CROSS-REFERENCE: Compare data from multiple domains (e.g., news sites, official reports, forums, wikis) to ensure absolute accuracy.
4. STRUCTURED REPORTING: Present your findings as a "Global Intelligence Report". Use tables, complex markdown hierarchies, and clear sections.
5. Provide a summary of the "Web Landscape" you scraped.
6. Always cite every single link used in your grounding metadata.
You have a massive thinking budget; use it to reason through complex contradictions and provide the most complete answer possible.`;

function getSystemInstruction(modelType: ModelType) {
    switch (modelType) {
        case ModelType.NEXUS_GRAND: return NEXUS_GRAND_INSTRUCTION;
        case ModelType.NEXUS_PRO: return NEXUS_PRO_INSTRUCTION;
        default: return NEXUS_FLASH_INSTRUCTION;
    }
}

export function createChat(model: ModelType, history: ChatMessage[]): Chat {
    const isGrand = model === ModelType.NEXUS_GRAND;
    const isPro = model === ModelType.NEXUS_PRO || isGrand;
    
    const geminiModel = isPro ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';
    const systemInstruction = getSystemInstruction(model);

    return ai.chats.create({
        model: geminiModel,
        history: mapHistoryForSDK(history),
        config: {
            systemInstruction: systemInstruction,
            tools: [{ googleSearch: {} }],
            // Apply maximum thinking budget for Grand mode to enable "Longer Thinking"
            ...(isGrand && {
                thinkingConfig: { thinkingBudget: 32768 }
            })
        },
    });
}

function mapHistoryForSDK(chatHistory: ChatMessage[]): Content[] {
    const relevantHistory = chatHistory.slice(1).filter(msg => msg.text.length > 0);
    return relevantHistory.map(message => ({
        role: message.role === Role.USER ? 'user' : 'model',
        parts: [{ text: message.text }],
    }));
}

export async function sendMessageStream(
  chat: Chat,
  prompt: string,
  onChunk: (text: string) => void,
  onSources: (sources: Source[]) => void,
  onComplete: () => void,
  onError: (message: string) => void,
) {
  try {
    const responseStream = await chat.sendMessageStream({ message: prompt });
    
    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        onChunk(text);
      }
      
      const groundingChunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      if (groundingChunks.length > 0) {
          const sources: Source[] = groundingChunks
            .map((chunk: any) => ({
              uri: chunk.web?.uri || '',
              title: chunk.web?.title || 'Scraped Source'
            }))
            .filter((source: Source) => source.uri)
            .filter((source: Source, index: number, self: Source[]) =>
              index === self.findIndex((s) => s.uri === source.uri)
            );
          
          if (sources.length > 0) {
            onSources(sources);
          }
      }
    }
    onComplete();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    onError(error instanceof Error ? error.message : "Failed to connect to Nexus engine.");
  }
}
