'use client';

import { useState } from 'react';
import { supportedLanguages, Language, getTranslation } from '../data/languages';
import { Globe, Check, ArrowRight, Sparkles } from 'lucide-react';

interface LanguageSelectorProps {
  onLanguageSelect: (language: Language) => void;
}

export default function LanguageSelector({ onLanguageSelect }: LanguageSelectorProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [hoveredLanguage, setHoveredLanguage] = useState<string | null>(null);
  const [showAllLanguages, setShowAllLanguages] = useState(false);

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    // Small delay for visual feedback
    setTimeout(() => {
      onLanguageSelect(language);
    }, 300);
  };

  const currentTranslation = selectedLanguage?.code || 'en';

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-6">
      {/* Subtle Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-96 h-96 bg-mandi-green/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Simple Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-neutral-800 mb-3">स्मार्ट इको</h1>
          <p className="text-xl text-neutral-600 mb-8">
            {getTranslation(currentTranslation, 'selectLanguage')}
          </p>
        </div>

        {/* Language Grid - Simplified */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 animate-slide-up">
          {supportedLanguages.slice(0, showAllLanguages ? supportedLanguages.length : 8).map((language, index) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language)}
              className={`glass rounded-xl p-6 border transition-all duration-300 hover:scale-105 hover:border-mandi-green/40 ${
                selectedLanguage?.code === language.code
                  ? 'border-mandi-green bg-mandi-green/5 shadow-soft-lg'
                  : 'border-neutral-200'
              }`}
            >
              {selectedLanguage?.code === language.code && (
                <div className="absolute top-2 right-2">
                  <Check className="w-5 h-5 text-mandi-green" />
                </div>
              )}
              <div className="text-4xl mb-2">{language.flag}</div>
              <h3 className="text-base font-bold text-neutral-800">{language.nativeName}</h3>
            </button>
          ))}
        </div>

        {/* Show More Languages */}
        {supportedLanguages.length > 8 && !showAllLanguages && (
          <button
            onClick={() => setShowAllLanguages(true)}
            className="text-sm text-neutral-600 hover:text-mandi-green mb-8 transition-colors"
          >
            + {supportedLanguages.length - 8} more languages
          </button>
        )}

        {/* Continue Button */}
        {selectedLanguage && (
          <button
            onClick={() => onLanguageSelect(selectedLanguage)}
            className="bg-gradient-to-r from-mandi-green to-mandi-teal text-white px-10 py-4 rounded-xl font-bold text-lg shadow-soft-lg hover:shadow-soft transition-all duration-300 hover:scale-105"
          >
            {getTranslation(selectedLanguage.code, 'continue')} →
          </button>
        )}
      </div>
    </div>
  );
}