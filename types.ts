// Data Models

export enum InteractionType {
  CHAT = 'Chat',
  CALL = 'Call',
  EMAIL = 'Email'
}

export interface CriterionScore {
  name: string;
  score: number;
  maxScore: number;
  feedback: string;
  status: 'excellent' | 'good' | 'average' | 'poor';
}

export interface AnalysisResult {
  overallScore: number;
  summary: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative' | 'Mixed';
  criteria: CriterionScore[];
  strengths: string[];
  weaknesses: string[];
  coachingTips: string[];
  criticalFlags: string[]; // e.g., "Profanity detected", "Legal threat"
}

export interface QAInteraction {
  id: string;
  agentName: string;
  customerName: string;
  date: string;
  type: InteractionType;
  transcript: string;
  analysis: AnalysisResult | null;
  status: 'pending' | 'completed' | 'failed';
}

export type ViewState = 'dashboard' | 'analyzer' | 'history' | 'settings';
