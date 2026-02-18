
export interface Question {
  id: number;
  textAr: string;
  textEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctAnswer: number;
  category: string;
  difficultyAr: string;
  difficultyEn: string;
  explanationAr?: string;
  explanationEn?: string;
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  SUMMARY = 'SUMMARY',
  STORIES = 'STORIES'
}

export interface Category {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  color: string;
}

export interface Lifelines {
  skip: number;
  fiftyFifty: number;
  extraTime: number;
}

export interface Story {
  id: string;
  type: 'prophet' | 'ahl_albayt';
  subjectId: string;
  subjectNameAr: string;
  subjectNameEn: string;
  titleAr: string;
  titleEn: string;
  contentAr: string;
  contentEn: string;
  virtueAr: string;
  virtueEn: string;
  activityAr: string;
  activityEn: string;
  illustration: string;
  themeColor: string;
}

export type Language = 'ar' | 'en' | 'fr' | 'es' | 'de' | 'tr' | 'ur' | 'fa' | 'id' | 'ru' | 'it' | 'pt';
