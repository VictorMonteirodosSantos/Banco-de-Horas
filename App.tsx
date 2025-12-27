
import React, { useState, useEffect } from 'react';
import { TimeEntry, Goals } from './types';
import Dashboard from './components/Dashboard';
import EntryList from './components/EntryList';
import AddEntryForm from './components/AddEntryForm';
import Settings from './components/Settings';
import AISummary from './components/AISummary';

const App: React.FC = () => {
  const [entries, setEntries] = useState<TimeEntry[]>(() => {
    const saved = localStorage.getItem('horafoco_entries');
    return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState<Goals>(() => {
    const saved = localStorage.getItem('horafoco_goals');
    return saved ? JSON.parse(saved) : { weekly: 40, monthly: 160 };
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'entries' | 'settings'>('dashboard');

  useEffect(() => {
    localStorage.setItem('horafoco_entries', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem('horafoco_goals', JSON.stringify(goals));
  }, [goals]);

  const addEntry = (entry: Omit<TimeEntry, 'id'>) => {
    const newEntry = { ...entry, id: crypto.randomUUID() };
    setEntries([newEntry, ...entries]);
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  const updateGoals = (newGoals: Goals) => {
    setGoals(newGoals);
  };

  return (
    <div className="min-h-screen pb-20 flex flex-col items-center bg-transparent">
      <header className="w-full max-w-xl px-4 py-4 flex justify-end items-center">
        <button 
          onClick={() => setActiveTab('settings')}
          className="p-2 text-slate-400 hover:text-indigo-400 transition-colors bg-[#0a0f1e]/60 backdrop-blur-md rounded-full border border-white/10 shadow-lg"
        >
          <i className="fas fa-cog text-lg"></i>
        </button>
      </header>

      <main className="w-full max-w-xl px-4 flex-1 space-y-4">
        {activeTab === 'dashboard' && (
          <>
            <Dashboard entries={entries} goals={goals} />
            <AISummary entries={entries} goals={goals} />
            <AddEntryForm onAdd={addEntry} />
          </>
        )}

        {activeTab === 'entries' && (
          <EntryList entries={entries} onDelete={deleteEntry} />
        )}

        {activeTab === 'settings' && (
          <Settings goals={goals} onUpdate={updateGoals} onBack={() => setActiveTab('dashboard')} />
        )}
      </main>

      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-[#0a0f1e]/80 backdrop-blur-xl shadow-2xl rounded-2xl p-1.5 flex gap-1 border border-white/10 z-50">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5'}`}
        >
          <i className="fas fa-chart-pie text-sm"></i>
          <span className="font-medium text-sm">Dashboard</span>
        </button>
        <button 
          onClick={() => setActiveTab('entries')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${activeTab === 'entries' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5'}`}
        >
          <i className="fas fa-list text-sm"></i>
          <span className="font-medium text-sm">Logs</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
