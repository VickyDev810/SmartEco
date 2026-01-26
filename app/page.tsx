'use client';

import { useState } from 'react';
import { User, TradeCategory, VendorProfile, Product, Deal } from './types';
import { Language } from './data/languages';
import LanguageSelector from './components/LanguageSelector';
import CategorySelector from './components/CategorySelector';
import VoiceRegistration from './components/VoiceRegistration';
import VendorMarketplace from './components/VendorMarketplace';
import VoiceNegotiation from './components/VoiceNegotiation';
import { Mic, Users, TrendingUp, Globe, Sparkles, Zap, Shield } from 'lucide-react';
import { getTranslation } from './data/languages';

type AppState = 'language' | 'welcome' | 'user_type' | 'category' | 'registration' | 'marketplace' | 'negotiation';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('language');
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [userType, setUserType] = useState<'vendor' | 'customer'>('vendor');
  const [selectedCategory, setSelectedCategory] = useState<TradeCategory | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<VendorProfile | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    setAppState('welcome');
  };

  const handleUserTypeSelection = (type: 'vendor' | 'customer') => {
    setUserType(type);
    setAppState('category');
  };

  const handleCategorySelection = (category: TradeCategory) => {
    setSelectedCategory(category);
    setAppState('registration');
  };

  const handleRegistrationComplete = (user: User) => {
    setCurrentUser(user);
    setAppState('marketplace');
  };

  const handleStartNegotiation = (vendor: VendorProfile, product: Product) => {
    setSelectedVendor(vendor);
    setSelectedProduct(product);
    setAppState('negotiation');
  };

  const handleDealComplete = (deal: Deal) => {
    console.log('Deal completed:', deal);
    setAppState('marketplace');
  };

  const handleBackToMarketplace = () => {
    setSelectedVendor(null);
    setSelectedProduct(null);
    setAppState('marketplace');
  };

  const t = (key: string) => selectedLanguage ? getTranslation(selectedLanguage.code, key) : key;

  const renderLanguageScreen = () => (
    <LanguageSelector onLanguageSelect={handleLanguageSelect} />
  );

  const renderWelcomeScreen = () => (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-6">
      {/* Language Switcher */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={() => setAppState('language')}
          className="glass rounded-xl px-4 py-2 border border-neutral-200 text-neutral-700 hover:border-mandi-green/40 transition-all duration-300 flex items-center space-x-2"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">{selectedLanguage?.nativeName}</span>
        </button>
      </div>

      {/* Subtle Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-mandi-green/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Simple Hero */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-6xl font-bold text-neutral-800 mb-4">स्मार्ट इको</h1>
          <p className="text-2xl text-neutral-600 mb-8">
            {t('description')}
          </p>
        </div>

        {/* Main Action Buttons */}
        <div className="space-y-6 animate-scale-in">
          <h3 className="text-xl font-semibold text-neutral-700 mb-6">{t('whoAreYou')}</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <button
              onClick={() => handleUserTypeSelection('vendor')}
              className="group glass rounded-2xl p-8 border border-neutral-200 hover:border-mandi-green hover:bg-mandi-green/5 transition-all duration-300 hover:scale-105"
            >
              <div className="text-5xl mb-4">🏪</div>
              <h3 className="text-xl font-bold text-neutral-800 mb-2">{t('vendor')}</h3>
              <p className="text-sm text-neutral-600">{t('vendorSubtitle')}</p>
            </button>
            
            <button
              onClick={() => handleUserTypeSelection('customer')}
              className="group glass rounded-2xl p-8 border border-neutral-200 hover:border-mandi-blue hover:bg-mandi-blue/5 transition-all duration-300 hover:scale-105"
            >
              <div className="text-5xl mb-4">🛒</div>
              <h3 className="text-xl font-bold text-neutral-800 mb-2">{t('customer')}</h3>
              <p className="text-sm text-neutral-600">{t('customerSubtitle')}</p>
            </button>
          </div>
        </div>

        {/* Simple Features */}
        <div className="mt-16 grid grid-cols-3 gap-6 animate-fade-in">
          <div className="text-center">
            <div className="text-3xl mb-2">🎤</div>
            <p className="text-sm text-neutral-600">{t('features.voice')}</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🌍</div>
            <p className="text-sm text-neutral-600">22+ {t('languages')}</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🤖</div>
            <p className="text-sm text-neutral-600">{t('features.pricing')}</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentScreen = () => {
    switch (appState) {
      case 'language':
        return renderLanguageScreen();
        
      case 'welcome':
        return renderWelcomeScreen();
        
      case 'category':
        return (
          <div className="min-h-screen py-8">
            <CategorySelector
              onCategorySelect={handleCategorySelection}
              userType={userType}
              language={selectedLanguage?.code || 'hi'}
            />
          </div>
        );
        
      case 'registration':
        return selectedCategory ? (
          <div className="min-h-screen py-8">
            <VoiceRegistration
              category={selectedCategory}
              userType={userType}
              language={selectedLanguage?.code || 'hi'}
              onRegistrationComplete={handleRegistrationComplete}
            />
          </div>
        ) : null;
        
      case 'marketplace':
        return currentUser ? (
          <div className="min-h-screen py-8">
            <VendorMarketplace
              user={currentUser}
              onStartNegotiation={handleStartNegotiation}
            />
          </div>
        ) : null;
        
      case 'negotiation':
        return (currentUser && selectedVendor && selectedProduct) ? (
          <div className="min-h-screen py-8">
            <VoiceNegotiation
              vendor={selectedVendor}
              product={selectedProduct}
              customer={currentUser}
              onDealComplete={handleDealComplete}
              onBack={handleBackToMarketplace}
            />
          </div>
        ) : null;
        
      default:
        return renderLanguageScreen();
    }
  };

  return (
    <main className="relative">
      {renderCurrentScreen()}
    </main>
  );
}