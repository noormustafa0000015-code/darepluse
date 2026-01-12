
import React, { useState } from 'react';
import Button from './Button';
import { Player, GameMode } from '../types';
import { audioService } from '../services/audioService';

interface PlayerSetupProps {
  onStart: (players: Player[], mode: GameMode, source: 'ai' | 'classic') => void;
  onShowRules: () => void;
}

const PlayerSetup: React.FC<PlayerSetupProps> = ({ onStart, onShowRules }) => {
  const [players, setPlayers] = useState<Player[]>([
    { id: '1', name: 'Player 1', score: 0 },
    { id: '2', name: 'Player 2', score: 0 }
  ]);
  const [mode, setMode] = useState<GameMode>('friends');
  const [source, setSource] = useState<'ai' | 'classic'>('ai');
  const [newName, setNewName] = useState('');

  const addPlayer = () => {
    if (newName.trim()) {
      audioService.playClick();
      setPlayers([...players, { id: Date.now().toString(), name: newName.trim(), score: 0 }]);
      setNewName('');
    }
  };

  const removePlayer = (id: string) => {
    if (players.length > 2) {
      audioService.playSkip();
      setPlayers(players.filter(p => p.id !== id));
    }
  };

  const modes: { id: GameMode; label: string; icon: string; color: string }[] = [
    { id: 'friends', label: 'Friends', icon: '👥', color: 'indigo' },
    { id: 'couples', label: 'Couples', icon: '❤️', color: 'rose' },
    { id: 'party', label: 'Party', icon: '🎉', color: 'amber' },
    { id: 'kids', label: 'Kids', icon: '🍦', color: 'cyan' },
    { id: 'surprise', label: 'Surprise', icon: '🎲', color: 'emerald' }
  ];

  const handleStart = () => {
    audioService.playSuccess();
    onStart(players, mode, source);
  };

  return (
    <div className="w-full flex flex-col py-12 space-y-10 animate-in duration-500">
      {/* Header with improved Info Button positioning */}
      <header className="text-center relative pt-4">
        <h1 className="text-7xl font-black italic uppercase text-white tracking-tighter leading-none drop-shadow-2xl">
          DAREPULSE
        </h1>
        <p className="text-slate-500 font-black text-[11px] uppercase tracking-[0.3em] mt-3">
          AI-POWERED PARTY ENGINE
        </p>
        
        {/* Info/Rules Button - Made more robust and matches screenshot */}
        <button 
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            audioService.playPop();
            onShowRules();
          }}
          className="absolute -top-2 -right-2 w-12 h-12 glass rounded-full flex items-center justify-center text-indigo-400 hover:text-white transition-all shadow-2xl z-50 ring-1 ring-white/10 active:scale-90"
          aria-label="How to play"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </button>
      </header>

      {/* Select Vibe Section */}
      <section className="space-y-4">
        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">SELECT VIBE</label>
        <div className="grid grid-cols-5 gap-3">
          {modes.map((m) => (
            <button
              key={m.id}
              onClick={() => { audioService.playPop(); setMode(m.id); }}
              className={`flex flex-col items-center justify-center py-5 rounded-[24px] border transition-all duration-300 ${
                mode === m.id 
                  ? 'bg-indigo-600 border-indigo-400 shadow-[0_10px_30px_rgba(79,70,229,0.4)] scale-105 z-10' 
                  : 'bg-slate-900/40 border-white/5 text-slate-500 hover:border-white/10'
              }`}
            >
              <span className={`text-2xl mb-1.5 transition-transform ${mode === m.id ? 'scale-110' : 'grayscale opacity-60'}`}>{m.icon}</span>
              <span className={`text-[9px] font-black uppercase tracking-tighter ${mode === m.id ? 'text-white' : 'text-slate-600'}`}>{m.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Source Selection - Matches screenshot design */}
      <section className="space-y-4 animate-in duration-300">
        <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">SOURCE</label>
        <div className="flex gap-4">
          <button 
            onClick={() => { audioService.playPop(); setSource('ai'); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-3xl border text-[11px] font-black uppercase tracking-[0.2em] transition-all ${
              source === 'ai' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                : 'bg-slate-900/40 border-white/5 text-slate-600'
            }`}
          >
            SPARK ✨
          </button>
          <button 
            onClick={() => { audioService.playPop(); setSource('classic'); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-3xl border text-[11px] font-black uppercase tracking-[0.2em] transition-all ${
              source === 'classic' 
                ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.1)]' 
                : 'bg-slate-900/40 border-white/5 text-slate-600'
            }`}
          >
            CLASSIC 📚
          </button>
        </div>
      </section>

      {/* The Squad Section */}
      <section className="glass rounded-[48px] p-8 md:p-10 shadow-3xl space-y-6 relative border-white/10">
        <div className="flex justify-between items-end">
          <label className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-500 ml-1">THE SQUAD</label>
          <span className="text-[11px] font-black text-slate-600 tracking-widest">{players.length}/8</span>
        </div>
        
        <div className="flex gap-3">
          <input 
            type="text" 
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addPlayer()}
            placeholder="Add player..."
            className="flex-1 bg-white/5 border border-white/10 rounded-[24px] px-6 py-5 focus:outline-none focus:border-indigo-500 focus:bg-white/10 transition-all text-white font-bold placeholder:text-slate-700"
          />
          <button 
            onClick={addPlayer}
            className="bg-indigo-600 hover:bg-indigo-500 px-8 rounded-[24px] font-black text-xs uppercase tracking-widest active:scale-95 transition-all shadow-xl shadow-indigo-600/20"
          >
            ADD
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 max-h-64 overflow-y-auto pr-2 no-scrollbar">
          {players.map((player) => (
            <div key={player.id} className="flex items-center justify-between bg-white/5 p-5 rounded-3xl border border-white/5 group animate-in duration-300 hover:bg-white/10 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center text-sm font-black text-white shadow-lg">
                  {player.name.charAt(0).toUpperCase()}
                </div>
                <span className="font-black text-white truncate max-w-[80px] text-sm uppercase tracking-tight">{player.name}</span>
              </div>
              <button 
                onClick={() => removePlayer(player.id)}
                className="text-slate-600 hover:text-rose-500 transition-colors p-2 active:scale-75"
                disabled={players.length <= 2}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Start Button */}
      <Button 
        variant="primary" 
        className="w-full py-6 text-[13px] uppercase tracking-[0.4em] rounded-[32px] shadow-2xl" 
        onClick={handleStart}
      >
        LOCK IN & PLAY
      </Button>
    </div>
  );
};

export default PlayerSetup;
