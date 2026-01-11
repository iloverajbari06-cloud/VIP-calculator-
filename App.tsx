
import React, { useState, useEffect } from 'react';
import { AppTab, Language } from './types';
import { TRANSLATIONS } from './constants';
import StandardCalculator from './components/StandardCalculator';
import PercentageCalc from './components/PercentageCalc';
import LandCalc from './components/LandCalc';
import Notepad from './components/Notepad';
import About from './components/About';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.CALCULATOR);
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('super_calc_lang');
    return (saved as Language) || 'bn';
  });
  const [clipboard, setClipboard] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('super_calc_lang', lang);
  }, [lang]);

  const t = TRANSLATIONS[lang];

  const handleCopy = (text: string) => {
    setClipboard(text);
    navigator.clipboard.writeText(text).then(() => {
      // Small custom notification instead of standard alert for better UX
      const toast = document.createElement('div');
      toast.className = "fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-full text-sm z-50 animate-bounce";
      toast.innerText = t.copied;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
    });
  };

  const toggleLanguage = () => {
    setLang(prev => (prev === 'bn' ? 'en' : 'bn'));
  };

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.CALCULATOR:
        return <StandardCalculator lang={lang} onCopy={handleCopy} />;
      case AppTab.PERCENTAGE:
        return <PercentageCalc lang={lang} onCopy={handleCopy} />;
      case AppTab.LAND:
        return <LandCalc lang={lang} onCopy={handleCopy} />;
      case AppTab.NOTEPAD:
        return <Notepad lang={lang} initialPaste={clipboard} onPasteHandled={() => setClipboard('')} />;
      case AppTab.ABOUT:
        return <About lang={lang} />;
      default:
        return <StandardCalculator lang={lang} onCopy={handleCopy} />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto shadow-xl relative overflow-hidden">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-10 shrink-0">
        <div className="flex items-center gap-2">
          <i className="fas fa-calculator text-xl"></i>
          <h1 className="text-xl font-bold tracking-tight">{t.appTitle}</h1>
        </div>
        <button 
          onClick={toggleLanguage}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-1.5 rounded-lg text-sm font-bold border border-white/30 transition-all flex items-center gap-2"
        >
          <i className="fas fa-globe text-xs"></i>
          {t.langToggle}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20 custom-scrollbar bg-gray-50/50">
        <div className="p-4 max-w-full">
          {renderContent()}
        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        lang={lang} 
      />
    </div>
  );
};

export default App;
