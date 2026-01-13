
import React from 'react';
import { SavedMeditation } from '../types';

interface CalendarViewProps {
  history: SavedMeditation[];
  onBack: () => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ history, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto py-12 animate-slide-up">
      <div className="flex justify-between items-baseline mb-16 border-b border-white/5 pb-8">
        <h2 className="text-3xl font-serif text-white italic">Spiritual Archive</h2>
        <p className="text-stone-500 font-mono text-xs">{history.length} Entries recorded</p>
      </div>

      {history.length === 0 ? (
        <div className="py-40 text-center card-glass rounded-[3rem]">
          <p className="text-stone-500 uppercase tracking-widest text-xs">No records found yet</p>
        </div>
      ) : (
        <div className="space-y-12">
          {history.map((item, idx) => (
            <div key={idx} className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-start hover:bg-white/[0.02] p-8 -mx-8 rounded-[2.5rem] transition-colors">
              <div className="md:col-span-3 space-y-2">
                <p className="text-sm font-bold text-white/90">
                  {new Date(item.date).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' })}
                </p>
                <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">{item.word.theme}</p>
              </div>

              <div className="md:col-span-9 space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-serif text-white/80 italic leading-relaxed">
                    "{item.word.verse}"
                  </h3>
                  <p className="text-xs text-stone-600">{item.word.reference}</p>
                </div>

                <div className="grid grid-cols-1 gap-6 pt-4">
                  {item.word.questions.map((q, qIdx) => (
                    <div key={qIdx} className="space-y-2">
                      <p className="text-[10px] text-stone-500 font-mono uppercase tracking-tighter">Prompt {qIdx + 1}</p>
                      <p className="text-stone-400 font-light leading-relaxed">{item.reflections[qIdx]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CalendarView;
