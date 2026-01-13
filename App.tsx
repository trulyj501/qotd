
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, WordCard, SavedMeditation } from './types';
import { fetchDailyWords } from './geminiService';
import SelectionView from './components/SelectionView';
import ResonanceView from './components/ResonanceView';
import DeepDiveView from './components/DeepDiveView';
import CalendarView from './components/CalendarView';
import { Icons, DEFAULT_WORDS } from './constants';

const CACHE_KEY = 'morning_grace_daily_cache';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.SELECTION);
  const [words, setWords] = useState<WordCard[]>(DEFAULT_WORDS); // 기본 10개로 시작
  const [selectedWord, setSelectedWord] = useState<WordCard | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [history, setHistory] = useState<SavedMeditation[]>([]);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  useEffect(() => {
    const savedHistory = localStorage.getItem('morning_grace_history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));

    // 로컬 저장소에 오늘 추가로 불러온 데이터가 있다면 합침
    const today = new Date().toDateString();
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { date, data } = JSON.parse(cached);
      if (date === today && data && data.length > 0) {
        setWords(prev => {
          const combined = [...prev, ...data];
          const unique = combined.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
          return unique;
        });
      }
    }
  }, []);

  const handleFetchMore = async () => {
    try {
      setIsFetchingMore(true);
      const moreWords = await fetchDailyWords();
      if (moreWords && moreWords.length > 0) {
        setWords(prev => {
          const newWordsList = [...prev, ...moreWords];
          return newWordsList.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
        });
        
        // 캐싱 (내일은 새로운 풀이 나타날 수 있도록)
        localStorage.setItem(CACHE_KEY, JSON.stringify({
          date: new Date().toDateString(),
          data: moreWords
        }));
      }
    } catch (err) {
      console.error("Failed to discover more words:", err);
    } finally {
      setIsFetchingMore(false);
    }
  };

  const handleSelectWord = (word: WordCard) => {
    setSelectedWord(word);
    setCurrentState(AppState.RESONANCE);
  };

  const handleSaveMeditation = (reflections: string[]) => {
    if (!selectedWord) return;
    const newEntry: SavedMeditation = {
      date: new Date().toISOString(),
      word: selectedWord,
      reflections
    };
    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('morning_grace_history', JSON.stringify(updatedHistory));
    setCurrentState(AppState.CALENDAR);
  };

  return (
    <div className="flex h-screen bg-[#0c0c0c] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-16 md:w-20 border-r border-white/5 flex flex-col items-center py-8 space-y-8 z-50 bg-[#0c0c0c]">
        <div 
          className="w-10 h-10 rounded-xl bg-white flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg shadow-white/10"
          onClick={() => setCurrentState(AppState.SELECTION)}
        >
          <div className="w-4 h-4 bg-black rounded-sm rotate-45"></div>
        </div>
        
        <nav className="flex-1 flex flex-col space-y-4">
          <button 
            onClick={() => setCurrentState(AppState.SELECTION)}
            className={`sidebar-icon ${currentState === AppState.SELECTION ? 'text-white bg-white/10' : ''}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          </button>
          <button 
            onClick={() => setCurrentState(AppState.CALENDAR)}
            className={`sidebar-icon ${currentState === AppState.CALENDAR ? 'text-white bg-white/10' : ''}`}
          >
            <Icons.Calendar />
          </button>
        </nav>

        <div className="flex flex-col space-y-4">
          <button onClick={() => setIsAudioOn(!isAudioOn)} className="sidebar-icon">
            {isAudioOn ? <Icons.SoundOn /> : <Icons.SoundOff />}
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all cursor-pointer">
            <img src="https://i.pravatar.cc/100?u=morning-grace" alt="Profile" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto scrollbar-hide relative flex flex-col">
        <header className="sticky top-0 z-40 bg-[#0c0c0c]/80 backdrop-blur-xl border-b border-white/5 px-8 py-5 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <h2 className="text-sm font-semibold tracking-tight text-stone-400">
              {currentState === AppState.SELECTION ? 'The Encounter' : 
               currentState === AppState.CALENDAR ? 'Spiritual Archive' : 'Deep Reflection'}
            </h2>
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-stone-500 border border-white/10 font-mono uppercase">Local Mode</span>
          </div>
          <div className="flex items-center space-x-4">
             <div className="text-[10px] text-stone-500 font-mono">
              <span>{new Date().toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', weekday: 'short' })}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
          </div>
        </header>

        <div className="flex-1 p-8 max-w-7xl mx-auto w-full flex flex-col">
          {currentState === AppState.SELECTION && (
            <>
              <SelectionView words={words} onSelect={handleSelectWord} />
              <div className="mt-20 mb-12 flex flex-col items-center space-y-6">
                <div className="w-px h-16 bg-gradient-to-b from-white/10 to-transparent"></div>
                <button 
                  onClick={handleFetchMore}
                  disabled={isFetchingMore}
                  className="group relative px-10 py-4 rounded-full border border-white/5 hover:border-white/20 transition-all bg-white/[0.02] overflow-hidden"
                >
                  <span className={`text-[10px] font-bold tracking-[0.3em] uppercase transition-all ${isFetchingMore ? 'opacity-0' : 'opacity-100 group-hover:text-white text-stone-500'}`}>
                    Discover More Words
                  </span>
                  {isFetchingMore && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-4 h-4 border-t border-white/50 rounded-full animate-spin"></div>
                    </div>
                  )}
                </button>
                <p className="text-[9px] text-stone-600 font-mono tracking-tighter uppercase">Exploring the internal reservoir of wisdom</p>
              </div>
            </>
          )}
          
          {currentState === AppState.RESONANCE && selectedWord && (
            <ResonanceView word={selectedWord} onNext={() => setCurrentState(AppState.DEEP_DIVE)} onBack={() => setCurrentState(AppState.SELECTION)} />
          )}
          
          {currentState === AppState.DEEP_DIVE && selectedWord && (
            <DeepDiveView word={selectedWord} onSave={handleSaveMeditation} onBack={() => setCurrentState(AppState.RESONANCE)} />
          )}
          
          {currentState === AppState.CALENDAR && <CalendarView history={history} onBack={() => setCurrentState(AppState.SELECTION)} />}
        </div>
      </main>

      <audio id="bg-music" loop src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
      <EffectAudio isPlaying={isAudioOn} />
    </div>
  );
};

const EffectAudio: React.FC<{ isPlaying: boolean }> = ({ isPlaying }) => {
  useEffect(() => {
    const audio = document.getElementById('bg-music') as HTMLAudioElement;
    if (audio) {
      if (isPlaying) {
        audio.volume = 0.2;
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    }
  }, [isPlaying]);
  return null;
};

export default App;
