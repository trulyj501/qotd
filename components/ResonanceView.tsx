
import React from 'react';
import { WordCard } from '../types';

interface ResonanceViewProps {
  word: WordCard;
  onNext: () => void;
  onBack: () => void;
}

const ResonanceView: React.FC<ResonanceViewProps> = ({ word, onNext, onBack }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-[#0c0c0c] flex overflow-hidden animate-slide-up">
      {/* Visual Side */}
      <div className="hidden lg:block w-1/2 relative h-full">
        <img src={word.imageUrl} className="w-full h-full object-cover opacity-40" alt="" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0c0c0c]"></div>
      </div>

      {/* Content Side */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-20 lg:px-24">
        <button onClick={onBack} className="absolute top-10 left-10 text-stone-500 hover:text-white transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </button>

        <div className="max-w-xl space-y-12">
          <header className="space-y-4">
             <span className="text-[10px] tracking-[0.3em] font-mono text-stone-500 uppercase">{word.theme} Resonance</span>
             <h2 className="text-4xl md:text-5xl font-serif text-white/95 leading-tight italic">
               "{word.verse}"
             </h2>
             <p className="text-stone-400 font-mono text-sm">— {word.reference}</p>
          </header>

          <div className="w-16 h-px bg-white/10"></div>

          <p className="text-lg text-stone-300 leading-relaxed font-light">
            {word.context}
          </p>

          <footer className="pt-8">
            <button 
              onClick={onNext}
              className="px-10 py-4 bg-white text-black rounded-full text-xs font-bold tracking-widest hover:bg-stone-200 transition-all transform hover:scale-105 active:scale-95"
            >
              START MEDITATION
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ResonanceView;
