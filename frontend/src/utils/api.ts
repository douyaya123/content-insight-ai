import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8787';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AnalysisResult {
  keywords: string[];
  estimated_views: number;
  estimated_comments: number;
  author_info: {
    name: string;
    authority: string;
  };
  content_quality: string;
}

export interface AnalysisHistory {
  id: number;
  url: string;
  keywords: string;
  estimated_views: number;
  estimated_comments: number;
  author_info: string;
  content_quality: string;
  created_at: string;
}

export const analyzeContent = async (url: string): Promise<AnalysisResult> => {
  const response = await api.post<AnalysisResult>('/api/analyze', { url });
  return response.data;
};

export const getHistory = async (): Promise<AnalysisHistory[]> => {
  const response = await api.get<AnalysisHistory[]>('/api/history');
  return response.data;
};

