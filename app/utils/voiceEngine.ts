export class VoiceEngine {
  private recognition: any;
  private synthesis: any;
  private isListening: boolean = false;
  private isSupported: boolean = false;
  
  constructor() {
    if (typeof window !== 'undefined') {
      // Initialize Speech Recognition
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        this.recognition.lang = 'hi-IN'; // Default to Hindi
        this.isSupported = true;
      } else {
        console.warn('Speech Recognition not supported in this browser');
        this.isSupported = false;
      }
      
      // Initialize Speech Synthesis
      this.synthesis = window.speechSynthesis;
    }
  }
  
  isVoiceSupported(): boolean {
    return this.isSupported;
  }
  
  setLanguage(language: string) {
    if (this.recognition) {
      const langMap: Record<string, string> = {
        'hindi': 'hi-IN',
        'english': 'en-IN',
        'bengali': 'bn-IN',
        'tamil': 'ta-IN',
        'telugu': 'te-IN',
        'marathi': 'mr-IN',
        'gujarati': 'gu-IN'
      };
      this.recognition.lang = langMap[language] || 'hi-IN';
    }
  }
  
  async startListening(): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!this.recognition) {
        reject(new Error('Speech recognition not supported. Please use text input.'));
        return;
      }
      
      this.isListening = true;
      
      this.recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        this.isListening = false;
        resolve(transcript);
      };
      
      this.recognition.onerror = (event: any) => {
        this.isListening = false;
        console.error('Speech recognition error:', event.error);
        reject(new Error(`Speech recognition error: ${event.error}. Please use text input.`));
      };
      
      this.recognition.onend = () => {
        this.isListening = false;
      };
      
      try {
        this.recognition.start();
      } catch (error) {
        this.isListening = false;
        reject(new Error('Could not start speech recognition. Please use text input.'));
      }
    });
  }
  
  stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (error) {
        console.error('Error stopping recognition:', error);
      }
      this.isListening = false;
    }
  }
  
  speak(text: string, language: string = 'hindi'): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synthesis) {
        console.warn('Speech synthesis not supported');
        resolve();
        return;
      }
      
      // Cancel any ongoing speech
      this.synthesis.cancel();
      
      // Wait a bit for cancel to complete
      setTimeout(() => {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set voice based on language
        const langMap: Record<string, string> = {
          'hindi': 'hi-IN',
          'english': 'en-IN',
          'bengali': 'bn-IN',
          'tamil': 'ta-IN',
          'telugu': 'te-IN',
          'marathi': 'mr-IN',
          'gujarati': 'gu-IN'
        };
        
        const targetLang = langMap[language] || 'hi-IN';
        
        // Load voices if not already loaded
        const setVoiceAndSpeak = () => {
          const voices = this.synthesis.getVoices();
          const voice = voices.find(v => v.lang === targetLang || v.lang.startsWith(targetLang.split('-')[0]));
          
          if (voice) {
            utterance.voice = voice;
          }
          
          utterance.lang = targetLang;
          utterance.rate = 0.9;
          utterance.pitch = 1;
          utterance.volume = 1;
          
          let hasResolved = false;
          
          const resolveOnce = () => {
            if (!hasResolved) {
              hasResolved = true;
              resolve();
            }
          };
          
          utterance.onend = resolveOnce;
          utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            resolveOnce();
          };
          
          // Safety timeout - resolve after 15 seconds no matter what
          setTimeout(resolveOnce, 15000);
          
          try {
            this.synthesis.speak(utterance);
            
            // Additional safety: check if speaking started
            setTimeout(() => {
              if (!this.synthesis.speaking && !hasResolved) {
                console.warn('Speech did not start, resolving');
                resolveOnce();
              }
            }, 1000);
          } catch (error) {
            console.error('Error speaking:', error);
            resolveOnce();
          }
        };
        
        // Ensure voices are loaded
        const voices = this.synthesis.getVoices();
        if (voices.length > 0) {
          setVoiceAndSpeak();
        } else {
          // Wait for voices to load
          this.synthesis.onvoiceschanged = () => {
            setVoiceAndSpeak();
          };
          // Fallback if onvoiceschanged doesn't fire
          setTimeout(() => {
            if (this.synthesis.getVoices().length === 0) {
              console.warn('No voices loaded, speaking anyway');
            }
            setVoiceAndSpeak();
          }, 100);
        }
      }, 100);
    });
  }
  
  stopSpeaking() {
    if (this.synthesis) {
      try {
        this.synthesis.cancel();
      } catch (error) {
        console.error('Error stopping speech:', error);
      }
    }
  }
  
  getIsListening(): boolean {
    return this.isListening;
  }
}

// AI Response Generator
export class AIResponseGenerator {
  private context: any = {};
  
  setContext(context: any) {
    this.context = context;
  }
  
  async generateResponse(transcript: string, userType: 'vendor' | 'customer', step: string): Promise<string> {
    // Simulate AI processing - in real app, this would call OpenAI API
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const responses = this.getResponseTemplates();
    
    if (step === 'category_selection') {
      return responses.categorySelection[userType];
    }
    
    if (step === 'registration') {
      return this.generateRegistrationResponse(transcript, userType);
    }
    
    if (step === 'negotiation') {
      return this.generateNegotiationResponse(transcript);
    }
    
    return responses.default;
  }
  
  private generateRegistrationResponse(transcript: string, userType: 'vendor' | 'customer'): string {
    const lowerTranscript = transcript.toLowerCase();
    
    // Name detection
    if (lowerTranscript.includes('नाम') || lowerTranscript.includes('name')) {
      return "बहुत बढ़िया! अब बताइए आप कहां काम करते हैं?";
    }
    
    // Location detection
    if (lowerTranscript.includes('जयपुर') || lowerTranscript.includes('दिल्ली') || lowerTranscript.includes('मुंबई')) {
      return userType === 'vendor' 
        ? "समझ गया। आप कौन सा व्यापार करते हैं? कृषि, हस्तशिल्प, या सेवाएं?"
        : "ठीक है। आप क्या खरीदना चाहते हैं?";
    }
    
    // Category detection
    if (lowerTranscript.includes('कृषि') || lowerTranscript.includes('agriculture')) {
      return "बहुत अच्छा! आप कौन सी फसल या सब्जी बेचते हैं?";
    }
    
    if (lowerTranscript.includes('हस्तशिल्प') || lowerTranscript.includes('handicraft')) {
      return "वाह! आप कौन सा हस्तशिल्प बनाते हैं? कपड़े, गहने, या लकड़ी का काम?";
    }
    
    return "मैं समझ नहीं पाया। कृपया फिर से बताएं।";
  }
  
  private generateNegotiationResponse(transcript: string): string {
    const lowerTranscript = transcript.toLowerCase();
    
    if (lowerTranscript.includes('कीमत') || lowerTranscript.includes('भाव') || lowerTranscript.includes('price')) {
      return "आज मंडी में इसका भाव ₹25/किलो है। आप ₹24/किलो में दे सकते हैं क्या?";
    }
    
    if (lowerTranscript.includes('हां') || lowerTranscript.includes('ठीक') || lowerTranscript.includes('yes')) {
      return "बहुत बढ़िया! दोनों तरफ से confirm हो गया। अब delivery की बात करते हैं।";
    }
    
    if (lowerTranscript.includes('नहीं') || lowerTranscript.includes('no')) {
      return "कोई बात नहीं। आप कितने में देना चाहते हैं?";
    }
    
    return "मैं आपकी बात समझने की कोशिश कर रहा हूं। कृपया साफ बोलें।";
  }
  
  private getResponseTemplates() {
    return {
      categorySelection: {
        vendor: "नमस्ते! मैं आपका मंडी सहायक हूं। आप कौन सा व्यापार करते हैं? कृषि, हस्तशिल्प, सेवाएं, निर्माण, या खुदरा?",
        customer: "नमस्ते! मैं आपकी खरीदारी में मदद करूंगा। आप क्या खरीदना चाहते हैं?"
      },
      default: "मैं आपकी बात समझ नहीं पाया। कृपया फिर से कहें।"
    };
  }
}