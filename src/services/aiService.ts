import { OPENROUTER_KEYS, GEMINI_KEYS } from '../constants/apiKeys';
import { ANALYSIS_PROMPT, COMPARISON_PROMPT } from '../constants/prompts';

export type Provider = 'gemini' | 'openrouter';
export type Mode = 'analysis' | 'compare';

interface AnalysisRequest {
  mode: Mode;
  provider: Provider;
  codes: string[];
  customPrompts?: {
    analysis: string;
    comparison: string;
  };
}

class AIService {
  private currentOpenRouterKeyIndex = 0;
  private currentGeminiKeyIndex = 0;

  async analyzeCode({ mode, provider, codes, customPrompts }: AnalysisRequest): Promise<string> {
    try {
      if (provider === 'openrouter') {
        return await this.callOpenRouter(mode, codes, customPrompts);
      } else {
        return await this.callGemini(mode, codes, customPrompts);
      }
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('فشل في تحليل الكود. يرجى المحاولة مرة أخرى.');
    }
  }

  private async callOpenRouter(mode: Mode, codes: string[], customPrompts?: { analysis: string; comparison: string }): Promise<string> {
    const maxRetries = OPENROUTER_KEYS.length;
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const apiKey = OPENROUTER_KEYS[this.currentOpenRouterKeyIndex];
        const prompt = this.buildPrompt(mode, codes, customPrompts);

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'HTTP-Referer': window.location.href,
            'X-Title': 'Code Analysis Tool',
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model: 'x-ai/grok-4-fast:free',
            messages: [
              {
                role: 'user',
                content: prompt
              }
            ],
            max_tokens: 4000,
            temperature: 0.7
          })
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (data.choices && data.choices[0]?.message?.content) {
          return data.choices[0].message.content;
        }
        
        throw new Error('Invalid response format');
      } catch (error) {
        console.error(`OpenRouter attempt ${attempt + 1} failed:`, error);
        this.currentOpenRouterKeyIndex = (this.currentOpenRouterKeyIndex + 1) % OPENROUTER_KEYS.length;
        
        if (attempt === maxRetries - 1) {
          throw error;
        }
      }
    }
    
    throw new Error('جميع مفاتيح OpenRouter فشلت');
  }

  private async callGemini(mode: Mode, codes: string[], customPrompts?: { analysis: string; comparison: string }): Promise<string> {
    const maxRetries = GEMINI_KEYS.length;
    
    for (let attempt = 0; attempt < maxRetries; attempt++) {
      try {
        const apiKey = GEMINI_KEYS[this.currentGeminiKeyIndex];
        const prompt = this.buildPrompt(mode, codes, customPrompts);

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-goog-api-key': apiKey
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: prompt
                    }
                  ]
                }
              ],
              generationConfig: {
                maxOutputTokens: 4000,
                temperature: 0.7
              }
            })
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
          return data.candidates[0].content.parts[0].text;
        }
        
        throw new Error('Invalid response format');
      } catch (error) {
        console.error(`Gemini attempt ${attempt + 1} failed:`, error);
        this.currentGeminiKeyIndex = (this.currentGeminiKeyIndex + 1) % GEMINI_KEYS.length;
        
        if (attempt === maxRetries - 1) {
          throw error;
        }
      }
    }
    
    throw new Error('جميع مفاتيح Gemini فشلت');
  }

  private buildPrompt(mode: Mode, codes: string[], customPrompts?: { analysis: string; comparison: string }): string {
    const analysisPrompt = customPrompts?.analysis || ANALYSIS_PROMPT;
    const comparisonPrompt = customPrompts?.comparison || COMPARISON_PROMPT;
    
    if (mode === 'analysis') {
      const codesList = codes.map((code, index) => `\n### الكود ${index + 1}:\n\`\`\`\n${code}\n\`\`\``).join('\n');
      return `${analysisPrompt}${codesList}`;
    } else {
      return comparisonPrompt.replace('{code1}', codes[0]).replace('{code2}', codes[1]);
    }
  }
}

export const aiService = new AIService();