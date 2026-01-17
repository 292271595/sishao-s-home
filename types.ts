
export enum Subject {
  CHINESE = 'CHINESE',
  MATH = 'MATH',
  ENGLISH = 'ENGLISH'
}

export enum Difficulty {
  BASIC = 'BASIC',
  ADVANCED = 'ADVANCED'
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  userAnswers: number[];
}

export interface SubjectContent {
  title: string;
  icon: string;
  color: string;
  topics: string[];
}
