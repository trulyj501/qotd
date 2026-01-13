
export enum WordTheme {
  COMFORT = '위로',
  COURAGE = '용기',
  PATIENCE = '인내',
  GRATITUDE = '감사',
  HOPE = '소망',
  WISDOM = '지혜',
  PEACE = '평안'
}

export interface WordCard {
  id: string;
  theme: WordTheme;
  keyword: string;
  verse: string;
  reference: string;
  context: string;
  questions: string[];
  imageUrl: string;
}

export interface SavedMeditation {
  date: string;
  word: WordCard;
  reflections: string[];
}

export enum AppState {
  SELECTION = 'SELECTION',
  RESONANCE = 'RESONANCE',
  DEEP_DIVE = 'DEEP_DIVE',
  CALENDAR = 'CALENDAR'
}
