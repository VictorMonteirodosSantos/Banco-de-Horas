
import React, { useState, useEffect } from 'react';
import { TimeEntry, Goals } from '../types';
import { analyzeProductivity } from '../services/geminiService';

interface AISummaryProps {
  entries: TimeEntry[];
  goals: Goals;
}

const AISummary: React.FC<AISummaryProps> = ({ entries, goals }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const getAnalysis = async () => {
    if (entries.length === 0) return;
    setLoading(true);
    const result = await analyzeProductivity(entries, goals);
    setAnalysis(result || '');
    setLoading(false);
  };

  useEffect(() => {
    if (entries.length > 0 && !analysis) {
        getAnalysis();
    }
  }, []);

  if (entries.length === 0) return null;

  return (
    <div className="bg-indigo-900/40 backdrop-blur-md p-4 rounded-2xl text-white border border-indigo-500/20 shadow-xl">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-[10px] font-bold flex items-center gap-1.5 text-indigo-400 uppercase tracking-widest">
          <i className="fas fa-sparkles text-[8px]"></i>
          IA Insight
        </h4>
        <button 
            onClick={getAnalysis}
            className="text-slate-500 hover:text-white transition-colors"
        >
          <i className={`fas fa-redo-alt text-[10px] ${loading ? 'animate-spin' : ''}`}></i>
        </button>
      </div>
      
      <div className="text-[12px] leading-tight text-slate-300 font-medium italic overflow-hidden line-clamp-2">
        {loading ? (
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></span>
            <span>Refletindo...</span>
          </div>
        ) : (
          <p>{analysis || "Seu resumo aparecerá aqui."}</p>
        )}
      </div>
    </div>
  );
};

export default AISummary;
