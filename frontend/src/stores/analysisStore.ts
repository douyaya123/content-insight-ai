import { create } from 'zustand';
import { AnalysisResult, AnalysisHistory } from '../utils/api';

interface AnalysisState {
  result: AnalysisResult | null;
  history: AnalysisHistory[];
  loading: boolean;
  error: string | null;
  setResult: (result: AnalysisResult | null) => void;
  setHistory: (history: AnalysisHistory[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  result: null,
  history: [],
  loading: false,
  error: null,
  setResult: (result) => set({ result }),
  setHistory: (history) => set({ history }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));

