
import React, { useEffect } from 'react';
import { Player } from '../types';
import Button from './Button';
import { audioService } from '../services/audioService';

interface SummaryScreenProps {
  players: Player[];
  onPlayAgain: () => void;
  onNewGame: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ players, onPlayAgain, onNewGame }) => {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  useEffect(() => {
    audioService.playGameOver();
  }, []);

  return (
    <div className="w-full flex flex-col py-10 space-y-12 animate-in duration-700">
      <header className="text-center space-y-4">
        <div className="inline-block text-7xl animate-bounce mb-2">🏆</div>
        <h1 className="text-6xl font-black text-white tracking-tighter uppercase italic leading-none">Victory!</h1>
        <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">The scores are final</p>
      </header>

      <div className="space-y-4">
        {sortedPlayers.map((player, index) => (
          <div 
            key={player.id} 
            className={`flex items-center justify-between p-6 rounded-[32px] border transition-all ${
              index === 0 
                ? 'bg-gradient-to-r from-amber-500/20 to-yellow-600/20 border-amber-500/40 shadow-2xl scale-105' 
                : 'glass border-white/5'
            }`}
          >
            <div className="flex items-center gap-5">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base shadow-lg ${
                index === 0 ? 'bg-amber-500 text-slate-950' : 
                index === 1 ? 'bg-slate-300 text-slate-950' : 
                index === 2 ? 'bg-amber-800 text-white' : 
                'bg-slate-800 text-slate-500'
              }`}>
                {index + 1}
              </div>
              <div>
                <span className={`font-black text-xl block leading-none ${index === 0 ? 'text-amber-400' : 'text-slate-100'}`}>
                  {player.name}
                </span>
                {index === 0 && (
                  <span className="text-[8px] font-black uppercase tracking-[0.2em] text-amber-500/70 mt-1 block">The Legend</span>
                )}
              </div>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-white tabular-nums">{player.score}</span>
              <span className="text-[8px] font-black uppercase text-slate-500 block -mt-1 tracking-widest">Points</span>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-6 space-y-4">
        <Button 
          variant="primary" 
          className="w-full py-5 text-[10px] uppercase tracking-[0.3em]" 
          onClick={() => { audioService.playClick(); onPlayAgain(); }}
        >
          Rematch
        </Button>
        <button 
          onClick={() => { audioService.playClick(); onNewGame(); }}
          className="w-full py-4 text-slate-500 font-black uppercase tracking-[0.2em] text-[10px] hover:text-indigo-400 transition-colors"
        >
          Main Menu
        </button>
      </div>
    </div>
  );
};

export default SummaryScreen;
