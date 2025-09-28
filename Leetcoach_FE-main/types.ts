import React from 'react';

export enum ProblemDifficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard',
}

export interface Problem {
  id: number;
  title: string;
  difficulty: ProblemDifficulty;
  acceptance: string;
  tags: string[];
  status: 'solved' | 'attempted' | 'none';
  statement: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
}

export interface UserStats {
  solved: number;
  streak: number;
  accuracy: number;
  ranking: number;
}

export interface TopicMastery {
  name: string;
  solved: number;
}

export interface ProgressData {
  date: string;
  solved: number;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export interface InterviewCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  questions: string[];
}

export interface UserActivity {
  id: number;
  type: 'solved' | 'attempted' | 'interview';
  description: string;
  timestamp: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}
// ✅ Use Vite env variable
export const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
