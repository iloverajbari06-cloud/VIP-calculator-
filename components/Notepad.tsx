
import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface NotepadProps {
  lang: Language;
  initialPaste: string;
  onPasteHandled: () => void;
}

const Notepad: React.FC<NotepadProps> = ({ lang, initialPaste, onPasteHandled }) => {
  const [content, setContent] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const t = TRANSLATIONS[lang];
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('super_calc_notes');
    if (saved) setContent(saved);
  }, []);

  useEffect(() => {
    if (initialPaste) {
      const newContent = content ? `${content}\n---\n${initialPaste}` : initialPaste;
      setContent(newContent);
      localStorage.setItem('super_calc_notes', newContent);
      onPasteHandled();
    }
  }, [initialPaste, content, onPasteHandled]);

  const saveNotes = () => {
    localStorage.setItem('super_calc_notes', content);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const clearNotes = () => {
    if (window.confirm(lang === 'bn' ? 'আপনি কি সব মুছতে চান?' : 'Are you sure you want to clear all?')) {
      setContent('');
      localStorage.removeItem('super_calc_notes');
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[60vh] overflow-hidden">
        <div className="bg-gray-50 p-3 flex justify-between items-center border-b border-gray-100">
          <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{t.notepad}</span>
          <div className="space-x-2">
            <button 
              onClick={clearNotes}
              className="text-red-400 hover:text-red-600 p-2"
            >
              <i className="fas fa-trash"></i>
            </button>
            <button 
              onClick={saveNotes}
              className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                isSaved ? 'bg-green-100 text-green-600' : 'bg-green-600 text-white'
              }`}
            >
              {isSaved ? <><i className="fas fa-check mr-1"></i> {t.saved}</> : t.save}
            </button>
          </div>
        </div>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={t.notesPlaceholder}
          className="flex-1 w-full p-4 resize-none outline-none text-gray-700 leading-relaxed custom-scrollbar font-mono text-sm"
        />
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button 
          onClick={() => {
            if (textareaRef.current) {
              textareaRef.current.focus();
              document.execCommand('paste');
            }
          }}
          className="bg-white border-2 border-green-100 text-green-600 font-bold py-3 rounded-xl flex items-center justify-center active:scale-95 transition-all"
        >
          <i className="fas fa-paste mr-2"></i> {t.paste}
        </button>
        <button 
          onClick={saveNotes}
          className="bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all"
        >
          <i className="fas fa-save mr-2"></i> {t.save}
        </button>
      </div>
    </div>
  );
};

export default Notepad;
