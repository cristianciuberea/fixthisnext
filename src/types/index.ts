export type FTNLevel = 'Sales' | 'Profit' | 'Order' | 'Impact' | 'Legacy';
export type ScoreStatus = 'Critical' | 'Unstable' | 'Stable';

export interface QuizQuestion {
  id: string;
  level: FTNLevel;
  level_index: number;
  question_text: string;
  question_number: number;
}

export type KnowledgeSource =
  | 'intuition'
  | 'experience'
  | 'business_metrics'
  | 'historical_knowledge'
  | 'accounting_data';

export interface QuizResponse {
  questionId: string;
  answer: number;
  knowledgeSource: KnowledgeSource;
}

export interface LevelScore {
  level: FTNLevel;
  score: number;
  status: ScoreStatus;
}

export interface QuizResult {
  Sales: number;
  Profit: number;
  Order: number;
  Impact: number;
  Legacy: number;
  vitalNeed: FTNLevel;
  allScores: LevelScore[];
}

export interface LevelConfig {
  key: FTNLevel;
  label: string;
  labelRo: string;
  icon: string;
  description: string;
  index: number;
  color: string;
  bgColor: string;
  nextActions: string[];
  consequence: string;
}
