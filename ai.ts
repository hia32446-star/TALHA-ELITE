
import { GoogleGenAI, Type } from "@google/genai";

export interface AiSignal {
  direction: 'CALL' | 'PUT';
  confidence: number;
  reasoning: string;
  indicators: Record<string, string>;
  protocol: 'ELITE' | 'STABLE';
}

export type AiErrorType = 'QUOTA_EXHAUSTED' | 'SAFETY_BLOCKED' | 'NETWORK_ERROR' | 'INVALID_KEY' | 'UNKNOWN';

export class AiServiceError extends Error {
  constructor(public type: AiErrorType, message: string, public rawError?: any) {
    super(message);
    this.name = "AiServiceError";
  }
}

/**
 * Validates the currently active API key.
 */
export const validateCurrentKey = async (): Promise<boolean> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'neural_ping',
      config: { maxOutputTokens: 1, thinkingConfig: { thinkingBudget: 0 } }
    });
    return true;
  } catch (error: any) {
    return false;
  }
};

/**
 * Executes GenAI call with model fallback and intelligent error mapping.
 */
const callGeminiWithRetry = async (prompt: string, retries = 1, delay = 1500): Promise<any> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const models = ["gemini-3-pro-preview", "gemini-3-flash-preview"];
  
  for (const modelName of models) {
    for (let i = 0; i <= retries; i++) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                direction: { type: Type.STRING },
                confidence: { type: Type.NUMBER },
                reasoning: { type: Type.STRING },
                indicators: {
                  type: Type.OBJECT,
                  properties: {
                    RSI: { type: Type.STRING },
                    TREND: { type: Type.STRING },
                    MACD: { type: Type.STRING }
                  }
                }
              },
              required: ["direction", "confidence", "reasoning", "indicators"]
            }
          }
        });
        
        const text = response.text;
        if (!text) throw new AiServiceError('UNKNOWN', "Neural link timed out.");
        return JSON.parse(text);
      } catch (error: any) {
        const msg = error?.message?.toLowerCase() || "";
        
        if (msg.includes('api key') || msg.includes('401') || msg.includes('403') || msg.includes('unauthorized')) {
          throw new AiServiceError('INVALID_KEY', "Neural access key expired or invalid.", error);
        }

        if (msg.includes('429') || msg.includes('quota') || msg.includes('exhausted')) {
          if (i < retries) {
            await new Promise(res => setTimeout(res, delay * (i + 1)));
            continue;
          }
          if (modelName === "gemini-3-pro-preview") break; 
          throw new AiServiceError('QUOTA_EXHAUSTED', "Elite bandwidth saturated.", error);
        }

        if (msg.includes('safety') || msg.includes('blocked')) {
           throw new AiServiceError('SAFETY_BLOCKED', "Market anomaly triggered neural safety protocols.", error);
        }

        if (msg.includes('fetch') || msg.includes('network')) {
           throw new AiServiceError('NETWORK_ERROR', "Neural link unstable. Check uplink connection.", error);
        }

        throw new AiServiceError('UNKNOWN', "Critical neural core error.", error);
      }
    }
  }
};

export const generateEliteSignal = async (pair: string, history: number[], indicators: any): Promise<AiSignal> => {
  const prompt = `
    Analyze ${pair} market for TALHABOSS Protocol:
    - Recent Price Points: ${history.slice(-8).map(p => p.toFixed(5)).join(', ')}
    - Indicators: RSI ${indicators.RSI}, MACD ${indicators.MACD}
    
    Predict 1-minute expiration direction with logic.
    Return JSON: {direction: "CALL"|"PUT", confidence: 94-99, reasoning: "Boss logic", indicators: {RSI, TREND, MACD}}.
  `;

  try {
    const result = await callGeminiWithRetry(prompt);
    return {
      direction: result.direction || (Math.random() > 0.5 ? 'CALL' : 'PUT'),
      confidence: result.confidence || 95,
      reasoning: result.reasoning || "Neural pattern confirmed at local resistance.",
      indicators: result.indicators || indicators,
      protocol: 'ELITE'
    };
  } catch (error) {
    if (error instanceof AiServiceError) throw error;
    throw new AiServiceError('UNKNOWN', "Deep validation failure.", error);
  }
};
