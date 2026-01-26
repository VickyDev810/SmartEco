'use client';

import { useState, useEffect, useRef } from 'react';
import { VoiceEngine } from '../utils/voiceEngine';
import { geminiService } from '../services/geminiService';
import VoiceButton from './VoiceButton';
import { User, TradeCategory } from '../types';
import { CheckCircle, User as UserIcon, MapPin, Briefcase, Star, Loader2, AlertCircle } from 'lucide-react';
import React from 'react';

interface VoiceRegistrationProps {
  category: TradeCategory;
  userType: 'vendor' | 'customer';
  language: string;
  onRegistrationComplete: (user: User) => void;
}

interface RegistrationData {
  name?: string;
  location?: string;
  subcategory?: string;
  experience?: number;
  products?: string[];
  [key: string]: string | number | string[] | undefined;
}

export default function VoiceRegistration({ 
  category, 
  userType,
  language,
  onRegistrationComplete 
}: VoiceRegistrationProps) {
  const [voiceEngine] = useState(() => new VoiceEngine());
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [registrationData, setRegistrationData] = useState<RegistrationData>({});
  const [conversation, setConversation] = useState<Array<{type: 'ai' | 'user', text: string}>>([]);
  const [error, setError] = useState<string | null>(null);
  const [voiceSupported, setVoiceSupported] = useState(true);

  // ✅ FIX: Prevent double initialization from React Strict Mode
  const hasInitialized = useRef(false);
  const conversationEndRef = useRef<HTMLDivElement>(null);

  const getRegistrationSteps = () => {
    const isHindi = language === 'hi';
    
    return [
      { 
        key: 'name', 
        question: isHindi 
          ? `नमस्ते! मैं आपका SmartEco सहायक हूं। ${category.nameHindi} में आपका स्वागत है। आपका नाम क्या है?`
          : `Hello! I'm your SmartEco assistant. Welcome to ${category.name}. What is your name?`,
        icon: UserIcon,
      },
      { 
        key: 'location', 
        question: isHindi 
          ? 'बहुत बढ़िया! आप कहां से हैं? अपना शहर या गांव का नाम बताएं।'
          : 'Great! Where are you from? Tell me your city or village name.',
        icon: MapPin,
      },
      { 
        key: 'subcategory', 
        question: isHindi
          ? `आप ${category.nameHindi} में कौन सा काम करते हैं? जैसे ${category.subcategories.map(s => s.nameHindi).join(', ')}`
          : `What work do you do in ${category.name}? Like ${category.subcategories.map(s => s.name).join(', ')}`,
        icon: Briefcase,
      },
      { 
        key: 'experience', 
        question: isHindi
          ? 'कितने साल का अनुभव है आपको इस काम में?'
          : 'How many years of experience do you have in this work?',
        icon: Star,
      }
    ];
  };

  const registrationSteps = getRegistrationSteps();

  useEffect(() => {
    // ✅ FIX: Skip if already initialized (prevents duplicate in Strict Mode)
    if (hasInitialized.current) return;
    hasInitialized.current = true;

    setVoiceSupported(voiceEngine.isVoiceSupported());
    speakQuestion(registrationSteps[0].question);

    // Cleanup function
    return () => {
      try {
        voiceEngine.stopSpeaking();
        voiceEngine.stopListening();
      } catch (e) {
        console.error('Cleanup error:', e);
      }
    };
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation]);

  const speakQuestion = async (question: string) => {
    setIsSpeaking(true);
    setConversation(prev => [...prev, { type: 'ai', text: question }]);
    
    try {
      if (voiceSupported) {
        const voiceLang = language === 'hi' ? 'hindi' : 'english';
        await voiceEngine.speak(question, voiceLang);
      }
    } catch (error) {
      console.error('Speech error:', error);
      // Try to stop any ongoing speech
      try {
        voiceEngine.stopSpeaking();
      } catch (e) {
        console.error('Error stopping speech:', e);
      }
    } finally {
      setIsSpeaking(false);
    }
  };

  // ✅ FIX: Allow user to skip speech
  const skipSpeech = () => {
    try {
      window.speechSynthesis?.cancel();
      voiceEngine.stopSpeaking();
    } catch (e) {
      console.error('Error skipping speech:', e);
    }
    setIsSpeaking(false);
  };

  const handleVoiceInput = async (action: string) => {
    if (action === 'start_listening') {
      try {
        setIsListening(true);
        setError(null);
        const transcript = await voiceEngine.startListening();
        await handleUserResponse(transcript);
      } catch (error: any) {
        console.error('Voice input error:', error);
        setError(error.message || 'Voice input failed. Please use text input.');
        setIsListening(false);
      }
    } else if (action === 'stop_listening') {
      voiceEngine.stopListening();
      setIsListening(false);
    }
  };

  const handleManualInput = async (text: string) => {
    setError(null);
    await handleUserResponse(text);
  };

  const handleUserResponse = async (transcript: string) => {
    setIsListening(false);
    setConversation(prev => [...prev, { type: 'user', text: transcript }]);
    setIsProcessing(true);

    const currentStepData = registrationSteps[currentStep];
    
    try {
      const result = await geminiService.processRegistrationInput(
        transcript,
        currentStepData.key,
        language === 'hi' ? 'hindi' : 'english',
        { category: category.name, userType }
      );

      const newData = { ...registrationData };
      if (result.extractedData && result.extractedData.value) {
        if (currentStepData.key === 'experience') {
          const experienceMatch = result.extractedData.value.match(/\d+/);
          newData[currentStepData.key] = experienceMatch ? parseInt(experienceMatch[0]) : 1;
        } else {
          newData[currentStepData.key as keyof RegistrationData] = result.extractedData.value;
        }
      } else {
        if (currentStepData.key === 'experience') {
          const experienceMatch = transcript.match(/\d+/);
          newData[currentStepData.key] = experienceMatch ? parseInt(experienceMatch[0]) : 1;
        } else {
          newData[currentStepData.key as keyof RegistrationData] = transcript;
        }
      }
      
      setRegistrationData(newData);
      setIsProcessing(false);

      if (currentStep < registrationSteps.length - 1) {
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        await new Promise(resolve => setTimeout(resolve, 300));
        await speakQuestion(result.response || registrationSteps[nextStep].question);
      } else {
        await completeRegistration(newData);
      }
    } catch (error) {
      console.error('Processing error:', error);
      setIsProcessing(false);
      
      const newData = { ...registrationData };
      if (currentStepData.key === 'experience') {
        const experienceMatch = transcript.match(/\d+/);
        newData[currentStepData.key] = experienceMatch ? parseInt(experienceMatch[0]) : 1;
      } else {
        newData[currentStepData.key as keyof RegistrationData] = transcript;
      }
      setRegistrationData(newData);
      
      if (currentStep < registrationSteps.length - 1) {
        const nextStep = currentStep + 1;
        setCurrentStep(nextStep);
        await speakQuestion(registrationSteps[nextStep].question);
      } else {
        await completeRegistration(newData);
      }
    }
  };

  const completeRegistration = async (data: RegistrationData) => {
    const isHindi = language === 'hi';
    const confirmationMessage = isHindi
      ? `धन्यवाद ${data.name}! आपका registration complete हो गया। आप ${data.location} से ${category.nameHindi} का काम करते हैं।`
      : `Thank you ${data.name}! Your registration is complete. You work in ${category.name} from ${data.location}.`;
    
    await speakQuestion(confirmationMessage);

    const user: User = {
      id: Date.now().toString(),
      name: data.name || '',
      location: data.location || '',
      category: category,
      subcategory: data.subcategory || '',
      experience: data.experience || 1,
      language: language === 'hi' ? 'hindi' : 'english',
      type: userType,
      rating: 4.0,
      isOnline: true,
      profileComplete: true
    };

    setTimeout(() => {
      onRegistrationComplete(user);
    }, 2000);
  };

  const progress = ((currentStep + 1) / registrationSteps.length) * 100;
  const CurrentStepIcon = registrationSteps[currentStep]?.icon || UserIcon;

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Voice Support Warning */}
      {!voiceSupported && (
        <div className="mb-6 rounded-xl p-4 border border-amber-200 bg-amber-50">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800">Voice input not supported</p>
              <p className="text-xs text-amber-600 mt-1">Please use text input to continue registration.</p>
            </div>
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mb-6 rounded-xl p-4 border border-red-200 bg-red-50">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">Error</p>
              <p className="text-xs text-red-600 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Progress Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-neutral-600 font-medium">Registration Progress</span>
          <span className="text-sm font-semibold text-mandi-green">{currentStep + 1}/{registrationSteps.length}</span>
        </div>
        <div className="w-full bg-neutral-200 rounded-full h-2 mb-4">
          <div 
            className="h-full bg-gradient-to-r from-mandi-green to-emerald-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        
        {/* Step Indicators */}
        <div className="flex justify-between">
          {registrationSteps.map((step, idx) => {
            const Icon = step.icon;
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;
            return (
              <div key={step.key} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted ? 'bg-mandi-green text-white' : 
                  isCurrent ? 'bg-mandi-green/10 text-mandi-green ring-2 ring-mandi-green ring-offset-2' : 
                  'bg-neutral-100 text-neutral-400'
                }`}>
                  {isCompleted ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-xs mt-2 capitalize ${isCurrent ? 'text-mandi-green font-medium' : 'text-neutral-400'}`}>
                  {step.key}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Conversation Display */}
      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 mb-6 overflow-hidden">
        <div className="h-64 overflow-y-auto p-4 space-y-3">
          {conversation.map((message, index) => (
            <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                message.type === 'user' 
                  ? 'bg-gradient-to-r from-mandi-green to-emerald-500 text-white rounded-br-sm' 
                  : 'bg-neutral-100 text-neutral-800 rounded-bl-sm'
              }`}>
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}
          {isProcessing && conversation[conversation.length - 1]?.type !== 'ai' && (
            <div className="flex justify-start">
              <div className="bg-neutral-100 px-4 py-3 rounded-2xl rounded-bl-sm">
                <div className="flex items-center space-x-2">
                  <Loader2 className="w-4 h-4 animate-spin text-mandi-green" />
                  <span className="text-sm text-neutral-600">AI processing...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={conversationEndRef} />
        </div>
      </div>

      {/* Registration Data Preview */}
      {Object.keys(registrationData).length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-4 mb-6">
          <h3 className="font-medium text-neutral-700 mb-3">
            {language === 'hi' ? 'आपकी जानकारी:' : 'Your Information:'}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(registrationData).map(([key, value]) => (
              <div key={key} className="flex items-center space-x-2 p-2 rounded-lg bg-mandi-green/5">
                <CheckCircle size={16} className="text-mandi-green flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs text-neutral-500 capitalize block">{key}</span>
                  <span className="text-sm font-medium text-neutral-800 truncate block">{value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Voice Button */}
      <div className="text-center">
        {/* Speaking Indicator */}
        {isSpeaking && !isProcessing && (
          <div className="mb-4 inline-flex items-center space-x-2 px-4 py-2 bg-mandi-green/10 rounded-full border border-mandi-green/30">
            <div className="flex space-x-1">
              <div className="w-1 h-4 bg-mandi-green rounded-full animate-pulse" style={{animationDelay: '0ms'}}></div>
              <div className="w-1 h-4 bg-mandi-green rounded-full animate-pulse" style={{animationDelay: '150ms'}}></div>
              <div className="w-1 h-4 bg-mandi-green rounded-full animate-pulse" style={{animationDelay: '300ms'}}></div>
            </div>
            <span className="text-sm text-mandi-green font-medium">
              {language === 'hi' ? 'AI बोल रहा है...' : 'AI is speaking...'}
            </span>
          </div>
        )}
        
        <VoiceButton
          onVoiceInput={handleVoiceInput}
          onSpeakResponse={() => {}}
          onManualInput={handleManualInput}
          isListening={isListening}
          isSpeaking={isSpeaking || isProcessing}
          disabled={isProcessing}
        />
        
        {/* Skip Speech Button */}
        {isSpeaking && !isProcessing && (
          <button
            onClick={skipSpeech}
            className="mt-3 px-6 py-2 text-sm font-medium text-white bg-mandi-green hover:bg-mandi-green/90 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {language === 'hi' ? '⏭️ छोड़ें' : '⏭️ Skip'}
          </button>
        )}
        
        {isProcessing && (
          <p className="text-sm text-neutral-600 mt-3">
            {language === 'hi' ? 'AI आपका जवाब process कर रहा है...' : 'AI is processing your response...'}
          </p>
        )}
      </div>

      {/* Help Text */}
      <div className="mt-6 text-center">
        <p className="text-xs text-neutral-500">
          {voiceSupported 
            ? (language === 'hi' 
                ? 'माइक्रोफोन बटन दबाकर बोलें, या "Type instead" से text input करें'
                : 'Press the microphone button to speak, or use "Type instead" for text input')
            : (language === 'hi'
                ? '"Type instead" बटन से अपनी जानकारी दर्ज करें'
                : 'Use "Type instead" button to enter your information')
          }
        </p>
      </div>
    </div>
  );
}