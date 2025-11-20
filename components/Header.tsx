import React from 'react';
import { Language } from '../types';
import { translations } from '../services/translations';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onToggleLanguage }) => {
  const t = translations[language];

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            VS
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-none">{t.headerTitle}</h1>
            <p className="text-xs text-gray-500">{t.headerSubtitle}</p>
          </div>
        </div>
        
        <button 
          onClick={onToggleLanguage}
          className="flex items-center bg-gray-100 hover:bg-gray-200 rounded-full px-1 py-1 transition-colors"
        >
          <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${language === 'en' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500'}`}>
            EN
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${language === 'zh' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500'}`}>
            中文
          </span>
        </button>
      </div>
    </header>
  );
};
