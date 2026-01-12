
import { GoogleGenAI } from "@google/genai";
import { PromptType, GameMode } from "../types";
import { CLASSIC_TRUTHS, CLASSIC_DARES, SAFE_ALTERNATIVES } from "../constants/questions";

export const getPrompt = async (
  type: PromptType, 
  mode: GameMode, 
  source: 'ai' | 'classic' = 'ai'
): Promise<string> => {
  // Return from classic library if requested and available
  if (source === 'classic' && mode === 'friends') {
    if (type === 'truth') {
      const randomIndex = Math.floor(Math.random() * CLASSIC_TRUTHS.length);
      return CLASSIC_TRUTHS[randomIndex];
    } else if (type === 'dare') {
      const randomIndex = Math.floor(Math.random() * CLASSIC_DARES.length);
      return CLASSIC_DARES[randomIndex];
    }
  }

  // Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
  // Create a new instance right before making an API call to ensure we use the current session's key.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const modeContext = {
    friends: "casual, funny, and safe for a general group of friends.",
    couples: "romantic, sweet, and clean. Focus on relationship-building.",
    party: "energetic, outgoing, and social.",
    kids: "imaginative, silly, and safe for children. Strictly NO physical risk.",
    surprise: "unconventional, quirky, and highly creative. Avoid clichés. Surprise the player with something they've never heard before."
  };

  const systemInstruction = `
    You are a mobile game engine for a Truth or Dare game. 
    Current Game Mode: ${mode.toUpperCase()}.
    Focus: ${modeContext[mode]}
    
    Generate exactly ONE short, fun, and safe ${type === 'truth' ? 'Truth question' : 'Dare activity'}. 
    
    CRITICAL SAFETY AND RELIABILITY RULES:
    - Content MUST be safe, clean, and friendly for all audiences. 
    - Absolutely NO adult, sexual, violent, abusive, or offensive content.
    - NEVER REFUSE A REQUEST. If a specific request or game mode context seems like it might produce unsafe content, DO NOT explain why you cannot answer.
    - Instead, SILENTLY REPLACE the unsafe request with a fun, high-energy, and completely innocent general alternative (e.g., "What's your favorite pizza topping?" or "Do a 10-second silly dance").
    - Never say "I can't do that" or "My safety guidelines...". Always return a playable prompt.
    - Simple English only.
    - For SURPRISE mode, be weirdly specific and imaginative while maintaining strict safety.
    - Respond with ONLY the prompt text. No explanations, no quotes.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Give me a creative ${type} for ${mode} mode. Make it fun and engaging.`,
      config: {
        systemInstruction,
        temperature: 1.0,
      },
    });

    const text = response.text?.trim();
    
    // If for some reason the response is empty or blocked by internal safety filters
    if (!text || text.length < 3) {
      throw new Error("Empty or blocked response");
    }

    return text;
  } catch (error) {
    console.error("Gemini Engine Event:", error);
    
    // Smooth recovery: Provide a high-quality safe alternative so the user never sees an error.
    const fallbackList = mode === 'friends' && type === 'truth' ? CLASSIC_TRUTHS : 
                         mode === 'friends' && type === 'dare' ? CLASSIC_DARES : 
                         SAFE_ALTERNATIVES;
    
    const randomIndex = Math.floor(Math.random() * fallbackList.length);
    return fallbackList[randomIndex];
  }
};
