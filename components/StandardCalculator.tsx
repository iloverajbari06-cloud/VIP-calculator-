
import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface StandardCalculatorProps {
  lang: Language;
  onCopy: (val: string) => void;
}

const StandardCalculator: React.FC<StandardCalculatorProps> = ({ lang, onCopy }) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const t = TRANSLATIONS[lang];

  const handleNumber = (num: string) => {
    setDisplay(prev => prev === '0' ? num : prev + num);
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullEquation = equation + display;
      // Note: In a real high-security app, avoid eval. For this utility, it's fine.
      const result = eval(fullEquation.replace('×', '*').replace('÷', '/'));
      setDisplay(String(result));
      setEquation('');
    } catch {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const buttons = [
    { val: '7', type: 'num' }, { val: '8', type: 'num' }, { val: '9', type: 'num' }, { val: '÷', type: 'op', bg: 'bg-green-100' },
    { val: '4', type: 'num' }, { val: '5', type: 'num' }, { val: '6', type: 'num' }, { val: '×', type: 'op', bg: 'bg-green-100' },
    { val: '1', type: 'num' }, { val: '2', type: 'num' }, { val: '3', type: 'num' }, { val: '-', type: 'op', bg: 'bg-green-100' },
    { val: '0', type: 'num' }, { val: '.', type: 'num' }, { val: '=', type: 'eq', bg: 'bg-green-600 text-white' }, { val: '+', type: 'op', bg: 'bg-green-100' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="bg-white rounded-2xl shadow-inner p-6 mb-4 flex flex-col items-end min-h-[120px] justify-center border border-gray-100">
        <div className="text-gray-400 text-sm h-6 overflow-hidden">{equation}</div>
        <div className="text-4xl font-bold text-gray-800 break-all">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <button 
          onClick={clear}
          className="col-span-2 bg-red-50 text-red-600 font-bold py-4 rounded-xl active:scale-95 transition-transform"
        >
          {t.clear}
        </button>
        <button 
          onClick={() => onCopy(display)}
          className="col-span-2 bg-green-50 text-green-600 font-bold py-4 rounded-xl active:scale-95 transition-transform"
        >
          <i className="fas fa-copy mr-2"></i> {t.copy}
        </button>

        {buttons.map((btn) => (
          <button
            key={btn.val}
            onClick={() => {
              if (btn.type === 'num') handleNumber(btn.val);
              else if (btn.type === 'op') handleOperator(btn.val);
              else if (btn.type === 'eq') calculate();
            }}
            className={`${btn.bg || 'bg-white text-gray-700 shadow-sm'} font-bold py-5 rounded-xl text-xl active:scale-90 transition-all`}
          >
            {btn.val}
          </button>
        ))}
      </div>
    </div>
  );
};

export default StandardCalculator;
