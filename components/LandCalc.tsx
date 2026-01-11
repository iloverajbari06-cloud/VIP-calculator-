
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, LAND_UNITS } from '../constants';

interface LandCalcProps {
  lang: Language;
  onCopy: (val: string) => void;
}

const LandCalc: React.FC<LandCalcProps> = ({ lang, onCopy }) => {
  const [mode, setMode] = useState<'rect' | 'heron'>('rect');
  const [vals, setVals] = useState({ length: '', width: '', sideA: '', sideB: '', sideC: '' });
  const [result, setResult] = useState<{ sqFt: number, decimal: number, katha: number } | null>(null);

  const t = TRANSLATIONS[lang];

  const calculate = () => {
    let area = 0;
    if (mode === 'rect') {
      area = (parseFloat(vals.length) || 0) * (parseFloat(vals.width) || 0);
    } else {
      const a = parseFloat(vals.sideA) || 0;
      const b = parseFloat(vals.sideB) || 0;
      const c = parseFloat(vals.sideC) || 0;
      if (a + b > c && a + c > b && b + c > a) {
        const s = (a + b + c) / 2;
        area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      }
    }

    if (area > 0) {
      setResult({
        sqFt: area,
        decimal: area / LAND_UNITS.DECIMAL_SQFT,
        katha: area / LAND_UNITS.KATHA_SQFT
      });
    }
  };

  const handleInput = (key: string, val: string) => {
    setVals(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="flex bg-gray-200/50 p-1.5 rounded-2xl">
        <button 
          onClick={() => setMode('rect')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'rect' ? 'bg-white shadow-sm text-green-700' : 'text-gray-500'}`}
        >
          <i className="fas fa-vector-square mr-2 text-xs"></i>
          {t.landCalc}
        </button>
        <button 
          onClick={() => setMode('heron')}
          className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${mode === 'heron' ? 'bg-white shadow-sm text-green-700' : 'text-gray-500'}`}
        >
          <i className="fas fa-draw-polygon mr-2 text-xs"></i>
          {t.heronsFormula}
        </button>
      </div>

      <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
        {mode === 'rect' ? (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-tight">{t.length}</label>
              <input 
                type="number"
                value={vals.length}
                onChange={(e) => handleInput('length', e.target.value)}
                className="w-full border-2 border-gray-100 bg-gray-50/50 rounded-2xl p-4 outline-none focus:border-green-500 transition-all font-mono"
                placeholder="0.0"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-tight">{t.width}</label>
              <input 
                type="number"
                value={vals.width}
                onChange={(e) => handleInput('width', e.target.value)}
                className="w-full border-2 border-gray-100 bg-gray-50/50 rounded-2xl p-4 outline-none focus:border-green-500 transition-all font-mono"
                placeholder="0.0"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 mb-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-tight">{t.sideA}</label>
              <input 
                type="number"
                value={vals.sideA}
                onChange={(e) => handleInput('sideA', e.target.value)}
                className="w-full border-2 border-gray-100 bg-gray-50/50 rounded-xl p-3 outline-none focus:border-green-500 transition-all text-sm font-mono"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-tight">{t.sideB}</label>
              <input 
                type="number"
                value={vals.sideB}
                onChange={(e) => handleInput('sideB', e.target.value)}
                className="w-full border-2 border-gray-100 bg-gray-50/50 rounded-xl p-3 outline-none focus:border-green-500 transition-all text-sm font-mono"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-tight">{t.sideC}</label>
              <input 
                type="number"
                value={vals.sideC}
                onChange={(e) => handleInput('sideC', e.target.value)}
                className="w-full border-2 border-gray-100 bg-gray-50/50 rounded-xl p-3 outline-none focus:border-green-500 transition-all text-sm font-mono"
                placeholder="0"
              />
            </div>
          </div>
        )}
        <button 
          onClick={calculate}
          className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-100 hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <i className="fas fa-calculator"></i>
          {t.calculate}
        </button>
      </div>

      {result && (
        <div className="bg-white p-6 rounded-3xl border border-green-50 shadow-sm animate-in zoom-in-95 duration-300">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-green-800 text-lg flex items-center gap-2">
              <span className="w-2 h-6 bg-green-500 rounded-full"></span>
              {t.result}
            </h3>
            <button 
              onClick={() => onCopy(`${t.sqFt}: ${result.sqFt.toFixed(2)}, ${t.decimal}: ${result.decimal.toFixed(3)}, ${t.katha}: ${result.katha.toFixed(3)}`)}
              className="bg-green-50 text-green-600 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-100 active:scale-90 transition-all"
            >
              <i className="fas fa-copy"></i>
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
              <span className="text-gray-500 font-semibold text-sm">{t.sqFt}</span>
              <span className="text-xl font-bold text-gray-800">{result.sqFt.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-green-50 rounded-2xl border border-green-100">
              <span className="text-green-700 font-bold text-sm">{t.decimal}</span>
              <span className="text-2xl font-black text-green-700">{result.decimal.toLocaleString(undefined, {maximumFractionDigits: 3})}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
              <span className="text-gray-500 font-semibold text-sm">{t.katha}</span>
              <span className="text-xl font-bold text-gray-800">{result.katha.toLocaleString(undefined, {maximumFractionDigits: 3})}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandCalc;
