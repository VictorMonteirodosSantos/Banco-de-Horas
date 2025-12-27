
import React, { useState } from 'react';
import { TimeEntry } from '../types';

interface AddEntryFormProps {
  onAdd: (entry: Omit<TimeEntry, 'id'>) => void;
}

const AddEntryForm: React.FC<AddEntryFormProps> = ({ onAdd }) => {
  const [hours, setHours] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hours || parseFloat(hours) <= 0) return;

    onAdd({
      hours: parseFloat(hours),
      description: description || 'Trabalho',
      date
    });

    setHours('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-900/30 backdrop-blur-md p-4 rounded-2xl border border-white/5 space-y-3">
      <div className="flex items-center gap-2 mb-1">
        <i className="fas fa-plus text-indigo-400 text-xs"></i>
        <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Registrar</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <input
            type="number"
            step="0.1"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            placeholder="Horas"
            className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600 text-blue-400 font-bold text-sm"
            required
          />
        </div>
        <div className="space-y-1">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 focus:ring-1 focus:ring-indigo-500 outline-none transition-all text-blue-400 font-bold text-sm"
            required
          />
        </div>
      </div>

      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Descrição rápida..."
        className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-600 text-blue-400 font-medium text-sm"
      />

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-900/20 active:scale-[0.98] text-sm"
      >
        Adicionar
      </button>
    </form>
  );
};

export default AddEntryForm;
