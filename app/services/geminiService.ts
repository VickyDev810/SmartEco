import { GoogleGenerativeAI } from '@google/generative-ai';

class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private model: any = null;

  constructor() {
    if (typeof window !== 'undefined') {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (apiKey) {
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      }
    }
  }

  async generateResponse(prompt: string, context?: any): Promise<string> {
    if (!this.model) {
      // Fallback response if API key not configured
      return this.getFallbackResponse(prompt, context);
    }

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API Error:', error);
      return this.getFallbackResponse(prompt, context);
    }
  }

  async processRegistrationInput(
    transcript: string,
    step: string,
    language: string,
    context: any
  ): Promise<{ response: string; extractedData: any }> {
    const prompt = `
You are a helpful assistant for SmartEco, a multilingual trade platform for local vendors in India.

Current Step: ${step}
User Language: ${language}
User Input: "${transcript}"
Context: ${JSON.stringify(context)}

Task: Extract relevant information from the user's input and provide a natural, conversational response in ${language}.

For name extraction: Extract the person's name
For location extraction: Extract city/village name
For category extraction: Identify the business category (agriculture, handicrafts, services, etc.)
For experience extraction: Extract years of experience (look for numbers)

Respond in JSON format:
{
  "response": "Your conversational response in ${language}",
  "extractedData": {
    "value": "extracted value",
    "confidence": "high/medium/low"
  }
}
`;

    try {
      const result = await this.generateResponse(prompt);
      const parsed = JSON.parse(result);
      return parsed;
    } catch (error) {
      return this.getFallbackRegistrationResponse(transcript, step, language);
    }
  }

  async processNegotiation(
    transcript: string,
    vendorName: string,
    customerName: string,
    product: any,
    marketPrice: number,
    language: string
  ): Promise<{ response: string; intent: string; suggestedPrice?: number }> {
    const prompt = `
You are an AI negotiation assistant for SmartEco, helping ${customerName} and ${vendorName} negotiate a fair price.

Product: ${product.name}
Current Price: ₹${product.price}/${product.unit}
Market Average: ₹${marketPrice}/${product.unit}
Customer Input: "${transcript}"
Language: ${language}

Analyze the customer's intent and provide:
1. A helpful response in ${language}
2. The intent (quantity_inquiry, price_negotiation, confirmation, general_inquiry)
3. If price negotiation, suggest a fair price

Respond in JSON format:
{
  "response": "Your response in ${language}",
  "intent": "intent_type",
  "suggestedPrice": number or null,
  "quantity": number or null
}
`;

    try {
      const result = await this.generateResponse(prompt);
      const parsed = JSON.parse(result);
      return parsed;
    } catch (error) {
      return this.getFallbackNegotiationResponse(transcript);
    }
  }

  async translateText(text: string, targetLanguage: string): Promise<string> {
    const prompt = `Translate the following text to ${targetLanguage}. Only return the translation, nothing else:\n\n${text}`;
    
    try {
      return await this.generateResponse(prompt);
    } catch (error) {
      return text; // Return original if translation fails
    }
  }

  async analyzeMarketTrends(
    product: string,
    category: string,
    region: string
  ): Promise<{ trend: string; insights: string[] }> {
    const prompt = `
Analyze market trends for ${product} in ${category} category in ${region}, India.

Provide:
1. Current trend (rising/falling/stable)
2. 3-5 key insights about pricing, demand, and market conditions

Respond in JSON format:
{
  "trend": "rising/falling/stable",
  "insights": ["insight1", "insight2", "insight3"]
}
`;

    try {
      const result = await this.generateResponse(prompt);
      return JSON.parse(result);
    } catch (error) {
      return {
        trend: 'stable',
        insights: ['Market conditions are normal', 'Demand is steady']
      };
    }
  }

  private getFallbackResponse(prompt: string, context?: any): string {
    // Simple fallback responses when API is not available
    if (prompt.includes('registration')) {
      return 'मैं आपकी बात समझ रहा हूं। कृपया जारी रखें।';
    }
    if (prompt.includes('negotiation')) {
      return 'यह एक अच्छा भाव है। क्या आप इससे सहमत हैं?';
    }
    return 'मैं आपकी मदद करने के लिए यहां हूं।';
  }

  private getFallbackRegistrationResponse(
    transcript: string,
    step: string,
    language: string
  ): { response: string; extractedData: any } {
    const responses: Record<string, string> = {
      name: language === 'hi' ? 'बहुत अच्छा! अब बताइए आप कहां से हैं?' : 'Great! Now tell me where you are from?',
      location: language === 'hi' ? 'समझ गया। आप कौन सा व्यापार करते हैं?' : 'Got it. What business do you do?',
      category: language === 'hi' ? 'बढ़िया! कितने साल का अनुभव है?' : 'Excellent! How many years of experience?',
      experience: language === 'hi' ? 'धन्यवाद! Registration पूरी हो रही है।' : 'Thank you! Completing registration.'
    };

    return {
      response: responses[step] || 'कृपया फिर से बताएं।',
      extractedData: {
        value: transcript,
        confidence: 'medium'
      }
    };
  }

  private getFallbackNegotiationResponse(transcript: string): {
    response: string;
    intent: string;
    suggestedPrice?: number;
  } {
    const lowerText = transcript.toLowerCase();
    
    if (lowerText.includes('हां') || lowerText.includes('yes') || lowerText.includes('ठीक')) {
      return {
        response: 'बहुत बढ़िया! Deal confirm हो गई।',
        intent: 'confirmation'
      };
    }
    
    if (lowerText.includes('नहीं') || lowerText.includes('no')) {
      return {
        response: 'कोई बात नहीं। आप कितने में लेना चाहते हैं?',
        intent: 'rejection'
      };
    }

    const numberMatch = transcript.match(/\d+/);
    if (numberMatch) {
      return {
        response: `₹${numberMatch[0]} एक अच्छा भाव है। मैं विक्रेता से बात करता हूं।`,
        intent: 'price_negotiation',
        suggestedPrice: parseInt(numberMatch[0])
      };
    }

    return {
      response: 'मैं आपकी बात समझ रहा हूं। कृपया quantity या price बताएं।',
      intent: 'general_inquiry'
    };
  }
}

export const geminiService = new GeminiService();111