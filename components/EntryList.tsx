
import React from 'react';
import { TimeEntry } from '../types';

interface EntryListProps {
  entries: TimeEntry[];
  onDelete: (id: string) => void;
}

const EntryList: React.FC<EntryListProps> = ({ entries, onDelete }) => {
  if (entries.length === 0) {
    return (
      <div className="text-center py-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-dashed border-white/10">
        <p className="text-slate-500 text-sm">Nenhum dado.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 pb-4">
      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] px-1 mb-2">Logs Recentes</p>
      {entries.map((entry) => (
        <div key={entry.id} className="bg-slate-900/40 backdrop-blur-md p-3 rounded-xl border border-white/5 flex justify-between items-center group hover:bg-white/5 transition-all">
          <div className="flex gap-3 items-center">
            <div className="w-9 h-9 bg-indigo-500/10 rounded-lg flex flex-col items-center justify-center text-indigo-400">
              <span className="text-[14px] font-bold leading-none">{new Date(entry.date).getUTCDate()}</span>
              <span className="text-[8px] font-bold uppercase leading-none mt-0.5">{new Date(entry.date).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">{entry.hours}h</p>
              <p className="text-[11px] text-slate-500 truncate max-w-[180px]">{entry.description}</p>
            </div>
          </div>
          <button 
            onClick={() => onDelete(entry.id)}
            className="p-2 text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
          >
            <i className="fas fa-trash-alt text-xs"></i>
          </button>
        </div>
      ))}
    </div>
  );
};

export default EntryList;
