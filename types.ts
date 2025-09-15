export enum Sentiment {
  POSITIVE = 'Positive',
  NEUTRAL = 'Neutral',
  NEGATIVE = 'Negative',
}

export interface Analysis {
  sentiment: Sentiment;
  summary: string;
  emotion: string;
  keywords: string[];
}

export interface JournalEntry {
  id: string;
  date: Date;
  text: string;
  analysis: Analysis | null;
  isAnalyzing: boolean;
}

export interface User {
    username: string;
}
