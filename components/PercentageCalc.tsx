
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface PercentageCalcProps {
  lang: Language;
  onCopy: (val: string) => void;
}

const PercentageCalc: React.FC<PercentageCalcProps> = ({ lang, onCopy }) => {
  const [original, setOriginal] = useState('');
  const [discount, setDiscount] = useState('');
  const [result, setResult] = useState<{ final: number, saved: number } | null>(null);
  
  const t = TRANSLATIONS[lang];

  const calculate = () => {
    const origVal = parseFloat(original);
    const discVal = parseFloat(discount);
    if (!isNaN(origVal) && !isNaN(discVal)) {
      const saved = (origVal * discVal) / 100;
      const final = origVal - saved;
      setResult({ final, saved });
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-600 mb-1">{t.originalPrice}</label>
          <input 
            type="number"
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            className="w-full border-2 border-green-100 rounded-xl p-3 focus:border-green-500 outline-none transition-colors"
            placeholder="0.00"
          />
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">{t.discount}</label>
          <input 
            type="number"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="w-full border-2 border-green-100 rounded-xl p-3 focus:border-green-500 outline-none transition-colors"
            placeholder="0"
          />
        </div>
        <button 
          onClick={calculate}
          className="w-full bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-green-700 active:scale-95 transition-all"
        >
          {t.calculate}
        </button>
      </div>

      {result && (
        <div className="bg-green-50 p-6 rounded-2xl border border-green-100 animate-slide-up">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-green-800 text-lg">{t.result}</h3>
            <button 
              onClick={() => onCopy(`${t.finalPrice}: ${result.final.toFixed(2)}, ${t.discountAmount}: ${result.saved.toFixed(2)}`)}
              className="text-green-600 hover:text-green-800"
            >
              <i className="fas fa-copy text-xl"></i>
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">{t.finalPrice}:</span>
              <span className="font-bold text-xl text-green-700">{result.final.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">{t.discountAmount}:</span>
              <span className="font-semibold text-gray-700">{result.saved.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PercentageCalc;
