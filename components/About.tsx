
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface AboutProps {
  lang: Language;
}

const About: React.FC<AboutProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-6 animate-fade-in py-4">
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-md">
          <i className="fas fa-user-tie text-4xl text-green-600"></i>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{t.devName}</h2>
        <p className="text-green-600 font-medium">{t.devTitle}</p>
      </div>

      <div className="space-y-3">
        <a 
          href="https://www.facebook.com/share/1CbTPZQ16d/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-blue-200 transition-colors"
        >
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mr-4">
            <i className="fab fa-facebook-f"></i>
          </div>
          <span className="flex-1 font-semibold text-gray-700">{t.fbLink}</span>
          <i className="fas fa-external-link-alt text-gray-300"></i>
        </a>

        <a 
          href="tel:01970787475" 
          className="flex items-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-green-200 transition-colors"
        >
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center mr-4">
            <i className="fas fa-phone-alt"></i>
          </div>
          <div className="flex-1">
            <span className="block font-semibold text-gray-700">01970787475</span>
            <span className="text-xs text-gray-400">{t.callNow}</span>
          </div>
          <i className="fas fa-chevron-right text-gray-300"></i>
        </a>
      </div>

      <div className="bg-green-50 p-6 rounded-2xl border border-green-100 mt-8">
        <p className="text-sm text-green-800 leading-relaxed text-center italic">
          {lang === 'bn' 
            ? '"সঠিক হিসাব ও সহজ সমাধানে সুপার ক্যালকুলেটর সবসময় আপনার পাশে।"' 
            : '"Super Calculator is always by your side for accurate calculations and easy solutions."'}
        </p>
      </div>

      <div className="text-center text-gray-400 text-xs mt-10">
        © 2024 Super Calculator Suite. Developed with ❤️ in Bangladesh.
      </div>
    </div>
  );
};

export default About;
