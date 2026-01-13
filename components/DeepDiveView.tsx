
import React, { useState } from 'react';
import { WordCard } from '../types';

interface DeepDiveViewProps {
  word: WordCard;
  onSave: (reflections: string[]) => void;
  onBack: () => void;
}

const DeepDiveView: React.FC<DeepDiveViewProps> = ({ word, onSave, onBack }) => {
  const [reflections, setReflections] = useState<string[]>(['', '', '']);

  const handleChange = (index: number, val: string) => {
    const newRefs = [...reflections];
    newRefs[index] = val;
    setReflections(newRefs);
  };

  const isComplete = reflections.every(r => r.trim().length > 0);

  return (
    <div className="max-w-4xl mx-auto py-12 animate-slide-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left: Summary */}
        <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 h-fit">
          <div className="p-8 card-glass rounded-[2rem] space-y-6">
            <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">{word.theme}</p>
            <h3 className="text-2xl font-serif text-white italic leading-relaxed">"{word.verse}"</h3>
            <p className="text-xs text-stone-500">{word.reference}</p>
          </div>
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-stone-500 hover:text-white transition-colors text-xs uppercase tracking-widest"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
            <span>Change Word</span>
          </button>
        </div>

        {/* Right: Questions */}
        <div className="lg:col-span-8 space-y-16">
          {word.questions.map((q, idx) => (
            <div key={idx} className="space-y-6 animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="flex items-baseline space-x-4">
                <span className="text-2xl font-mono text-white/10">{idx + 1}</span>
                <h4 className="text-xl font-medium text-white/80 leading-relaxed">{q}</h4>
              </div>
              <textarea
                value={reflections[idx]}
                onChange={(e) => handleChange(idx, e.target.value)}
                placeholder="Write your thoughts directly..."
                className="w-full h-40 p-8 bg-white/5 border border-white/5 rounded-[2rem] focus:border-white/20 focus:outline-none transition-all text-stone-200 leading-loose placeholder:text-stone-700"
              />
            </div>
          ))}

          <div className="pt-10 flex flex-col space-y-6">
            <button 
              onClick={() => onSave(reflections)}
              disabled={!isComplete}
              className={`w-full py-6 rounded-full text-xs font-bold tracking-[0.3em] uppercase transition-all shadow-2xl ${
                isComplete ? 'bg-white text-black hover:bg-stone-200' : 'bg-white/5 text-stone-600 cursor-not-allowed border border-white/5'
              }`}
            >
              Save Meditation
            </button>
            <p className="text-[10px] text-center text-stone-600 font-mono uppercase tracking-tighter">
              Your spiritual legacy is being recorded
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeepDiveView;
