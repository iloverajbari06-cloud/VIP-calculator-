
import React from 'react';
import { AppTab, Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface BottomNavProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  lang: Language;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, lang }) => {
  const t = TRANSLATIONS[lang];

  const tabs = [
    { id: AppTab.CALCULATOR, icon: 'fa-calculator', label: t.standardCalc },
    { id: AppTab.PERCENTAGE, icon: 'fa-percent', label: t.percentageCalc },
    { id: AppTab.LAND, icon: 'fa-map', label: t.landCalc },
    { id: AppTab.NOTEPAD, icon: 'fa-sticky-note', label: t.notepad },
    { id: AppTab.ABOUT, icon: 'fa-info-circle', label: t.about },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg max-w-md mx-auto z-10">
      <div className="flex justify-around items-center h-16">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center w-full h-full transition-all duration-200 ${
              activeTab === tab.id ? 'text-green-600' : 'text-gray-400'
            }`}
          >
            <i className={`fas ${tab.icon} text-lg mb-1`}></i>
            <span className="text-[10px] sm:text-xs font-medium">{tab.label}</span>
            {activeTab === tab.id && (
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-0.5"></div>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
