'use client';

import { tradeCategories } from '../data/categories';
import { TradeCategory } from '../types';
import { Sparkles, ArrowRight } from 'lucide-react';
import { getTranslation } from '../data/languages';

interface CategorySelectorProps {
  onCategorySelect: (category: TradeCategory) => void;
  userType: 'vendor' | 'customer';
  language?: string;
}

export default function CategorySelector({ onCategorySelect, userType, language = 'hi' }: CategorySelectorProps) {
  const t = (key: string) => getTranslation(language, key);
  
  const questionKey = `categoryQuestion.${userType}`;
  const subtitleKey = `categorySubtitle.${userType}`;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-64 h-64 bg-mandi-green/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto p-6 py-12">
        {/* Simple Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold text-neutral-800 mb-3">
            {t(questionKey)}
          </h2>
          <p className="text-lg text-neutral-600">
            {t(subtitleKey)}
          </p>
        </div>

        {/* Categories Grid - Cleaner */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
          {tradeCategories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category)}
              className="glass rounded-xl p-6 border border-neutral-200 hover:border-mandi-green hover:bg-mandi-green/5 transition-all duration-300 hover:scale-105 text-left group"
            >
              {/* Category Icon & Name */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-800">
                    {language === 'en' ? category.name : category.nameHindi}
                  </h3>
                </div>
              </div>
              
              {/* Subcategories - Simplified */}
              <div className="flex flex-wrap gap-2">
                {category.subcategories.slice(0, 2).map((sub) => (
                  <span
                    key={sub.id}
                    className="px-2 py-1 bg-neutral-100 text-xs text-neutral-600 rounded-full"
                  >
                    {language === 'en' ? sub.name : sub.nameHindi}
                  </span>
                ))}
                {category.subcategories.length > 2 && (
                  <span className="px-2 py-1 bg-mandi-green/10 text-xs text-mandi-green rounded-full font-semibold">
                    +{category.subcategories.length - 2}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Simple Voice Hint */}
        <div className="mt-12 text-center animate-fade-in">
          <p className="text-sm text-neutral-600">
            💡 {t('voiceCommand')}
          </p>
        </div>
      </div>
    </div>
  );
}