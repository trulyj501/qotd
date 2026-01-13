
import React, { useState } from 'react';
import { WordCard } from '../types';

interface SelectionViewProps {
  words: WordCard[];
  onSelect: (word: WordCard) => void;
}

const SelectionView: React.FC<SelectionViewProps> = ({ words, onSelect }) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImgError = (id: string) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
      {words.map((word, idx) => (
        <div 
          key={word.id} 
          onClick={() => onSelect(word)}
          className={`card-glass group rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:border-white/20 flex flex-col ${
            idx % 3 === 1 ? 'md:row-span-2' : ''
          }`}
        >
          {/* Header Metadata */}
          <div className="p-5 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
                <span className="text-[10px] font-bold text-stone-400">MG</span>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-white/80">{word.theme}</p>
                <p className="text-[9px] text-stone-500 font-mono">#{word.keyword}</p>
              </div>
            </div>
            <div className="text-[10px] text-stone-600 font-mono">0{idx + 1}</div>
          </div>

          {/* Visual Element */}
          {idx % 2 === 0 && (
            <div className="h-64 overflow-hidden relative bg-stone-900">
              {imgErrors[word.id] ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-stone-800 to-black p-12 text-center">
                   <p className="text-[10px] text-stone-600 font-mono uppercase tracking-[0.2em]">Spiritual Encounter</p>
                </div>
              ) : (
                <img 
                  src={word.imageUrl} 
                  onError={() => handleImgError(word.id)}
                  className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 group-hover:brightness-[0.9] transition-all duration-700" 
                  alt="" 
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-transparent"></div>
            </div>
          )}

          {/* Text Content */}
          <div className="p-6 flex-1 flex flex-col space-y-4">
            <h3 className="text-xl font-serif text-white/90 leading-relaxed italic group-hover:text-white transition-colors">
              "{word.verse}"
            </h3>
            <p className="text-[11px] text-stone-500 font-mono uppercase tracking-widest">{word.reference}</p>
            
            <div className="flex-1"></div>
            
            {/* Context Snippet */}
            <p className="text-xs text-stone-400 leading-relaxed line-clamp-3 opacity-60 group-hover:opacity-100 transition-opacity">
              {word.context}
            </p>
          </div>

          {/* Mock Input (Reply Directly) */}
          <div className="px-6 py-5 border-t border-white/5 bg-white/[0.02]">
            <div className="w-full h-10 px-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between group-hover:border-white/10 transition-all">
              <span className="text-[11px] text-stone-500">Discover this word...</span>
              <div className="flex space-x-2">
                <span className="text-xs grayscale group-hover:grayscale-0 transition-all">😊</span>
                <span className="text-xs opacity-40 group-hover:opacity-100 transition-all">✨</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SelectionView;
