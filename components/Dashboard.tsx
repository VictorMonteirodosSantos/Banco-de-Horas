
import React from 'react';
import { TimeEntry, Goals } from '../types';

interface DashboardProps {
  entries: TimeEntry[];
  goals: Goals;
}

const Dashboard: React.FC<DashboardProps> = ({ entries, goals }) => {
  const now = new Date();
  
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  
  const weeklyHours = entries
    .filter(e => new Date(e.date) >= startOfWeek)
    .reduce((acc, curr) => acc + curr.hours, 0);

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthlyHours = entries
    .filter(e => new Date(e.date) >= startOfMonth)
    .reduce((acc, curr) => acc + curr.hours, 0);

  const weeklyPercent = Math.min(Math.round((weeklyHours / goals.weekly) * 100), 100);
  const monthlyPercent = Math.min(Math.round((monthlyHours / goals.monthly) * 100), 100);

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-[#0a0f1e]/60 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-xl">
        <div className="flex justify-between items-start mb-2">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Semana</p>
          <span className="text-indigo-400 text-[10px] font-bold">{weeklyPercent}%</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{weeklyHours.toFixed(1)}<span className="text-slate-500 text-xs ml-0.5">/ {goals.weekly}h</span></h3>
        <div className="w-full bg-slate-800/50 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(99,102,241,0.5)]"
            style={{ width: `${weeklyPercent}%` }}
          />
        </div>
      </div>

      <div className="bg-[#0a0f1e]/60 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-xl">
        <div className="flex justify-between items-start mb-2">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Mês</p>
          <span className="text-emerald-400 text-[10px] font-bold">{monthlyPercent}%</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{monthlyHours.toFixed(1)}<span className="text-slate-500 text-xs ml-0.5">/ {goals.monthly}h</span></h3>
        <div className="w-full bg-slate-800/50 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-emerald-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(16,185,129,0.5)]"
            style={{ width: `${monthlyPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
