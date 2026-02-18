
import React, { useState, useEffect } from 'react';
import { Question, Lifelines, Language } from '../types';

interface QuizCardProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
  timeLeft: number;
  lifelines: Lifelines;
  useLifeline: (type: keyof Lifelines) => void;
  language: Language;
}

export const QuizCard: React.FC<QuizCardProps> = ({ 
  question, onAnswer, timeLeft, lifelines, useLifeline, language
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [hiddenOptions, setHiddenOptions] = useState<number[]>([]);
  const isAr = language === 'ar';

  useEffect(() => {
    setSelected(null);
    setHiddenOptions([]);
  }, [question]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    onAnswer(idx === question.correctAnswer);
  };

  const handleFiftyFifty = () => {
    if (lifelines.fiftyFifty <= 0 || selected !== null) return;
    useLifeline('fiftyFifty');
    const incorrect = question.optionsAr
      .map((_, i) => i)
      .filter(i => i !== question.correctAnswer)
      .sort(() => Math.random() - 0.5);
    setHiddenOptions(incorrect.slice(0, 2));
  };

  return (
    <div className={`w-full glass-card rounded-[3rem] p-8 md:p-12 relative overflow-hidden border-2 border-amber-500/20 shadow-2xl ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Visual Timer Bar */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/5 overflow-hidden">
        <div 
          className={`h-full transition-all duration-1000 ease-linear ${timeLeft < 5 ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : 'bg-amber-500 shadow-[0_0_10px_#fbbf24]'}`}
          style={{ width: `${(timeLeft / 15) * 100}%` }}
        />
      </div>

      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-2">
           <span className="px-4 py-1.5 bg-amber-500/10 text-amber-500 rounded-full text-[10px] font-black border border-amber-500/20 uppercase">
             {question.category}
           </span>
        </div>
        
        <div className="flex gap-3">
           <button 
             onClick={handleFiftyFifty}
             disabled={lifelines.fiftyFifty <= 0 || selected !== null}
             className={`w-10 h-10 rounded-xl border flex items-center justify-center font-black transition-all ${lifelines.fiftyFifty > 0 && !selected ? 'border-amber-500/40 text-amber-500 hover:bg-amber-500/20' : 'opacity-20 border-white/10'}`}
           >
             ½
           </button>
           <button 
             onClick={() => useLifeline('skip')}
             disabled={lifelines.skip <= 0 || selected !== null}
             className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${lifelines.skip > 0 && !selected ? 'border-sky-500/40 text-sky-400 hover:bg-sky-500/20' : 'opacity-20 border-white/10'}`}
           >
             ⏭
           </button>
        </div>
      </div>

      <h2 className="text-2xl md:text-4xl font-black mb-12 text-white leading-tight font-amiri min-h-[100px]">
        {isAr ? question.textAr : question.textEn}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(isAr ? question.optionsAr : question.optionsEn).map((opt, idx) => {
          if (hiddenOptions.includes(idx)) return <div key={idx} className="hidden md:block h-16 opacity-0" />;
          
          let btnStyle = "bg-white/5 border-white/10 hover:border-amber-500/40";
          if (selected !== null) {
            if (idx === question.correctAnswer) btnStyle = "bg-emerald-500/40 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]";
            else if (idx === selected) btnStyle = "bg-rose-500/40 border-rose-400";
            else btnStyle = "opacity-20 grayscale scale-95";
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={selected !== null}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 text-lg font-bold flex items-center gap-4 ${btnStyle}`}
            >
              <span className="w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center text-xs opacity-50 font-black">
                {idx + 1}
              </span>
              <span className="flex-1 text-center md:text-start">{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (isAr ? question.explanationAr : question.explanationEn) && (
        <div className="mt-8 p-6 bg-amber-500/5 rounded-2xl border border-amber-500/20 animate-in slide-in-from-bottom-4 duration-500">
          <p className="text-sm md:text-lg font-medium italic opacity-80 leading-relaxed font-amiri">
            <span className="text-amber-500 font-black not-italic ml-2">💡 نفحة معرفية:</span>
            {isAr ? question.explanationAr : question.explanationEn}
          </p>
        </div>
      )}
    </div>
  );
};
