
import React, { useState } from 'react';
import { Goals } from '../types';

interface SettingsProps {
  goals: Goals;
  onUpdate: (goals: Goals) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ goals, onUpdate, onBack }) => {
  const [weekly, setWeekly] = useState(goals.weekly.toString());
  const [monthly, setMonthly] = useState(goals.monthly.toString());

  const handleSave = () => {
    onUpdate({
      weekly: parseFloat(weekly),
      monthly: parseFloat(monthly)
    });
    onBack();
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Configurar Metas</h3>
        <button onClick={onBack} className="text-slate-500 hover:text-white transition-colors">
          <i className="fas fa-times text-lg"></i>
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 px-1">Meta Semanal</label>
          <div className="relative">
            <input
              type="number"
              value={weekly}
              onChange={(e) => setWeekly(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 focus:ring-1 focus:ring-indigo-500 outline-none text-blue-400 font-bold"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold text-sm">h</span>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5 px-1">Meta Mensal</label>
          <div className="relative">
            <input
              type="number"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 focus:ring-1 focus:ring-indigo-500 outline-none text-blue-400 font-bold"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 font-bold text-sm">h</span>
          </div>
        </div>
      </div>

      <div className="pt-2 space-y-2">
        <button
          onClick={handleSave}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-900/20"
        >
          Salvar
        </button>
        <button
          onClick={() => {
            if(confirm('Limpar histórico?')) {
              localStorage.removeItem('horafoco_entries');
              window.location.reload();
            }
          }}
          className="w-full bg-red-500/10 text-red-400 font-bold py-3.5 rounded-xl hover:bg-red-500/20 transition-all border border-red-500/20 text-sm"
        >
          Limpar Tudo
        </button>
      </div>
    </div>
  );
};

export default Settings;
