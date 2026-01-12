
import React, { useState, useEffect } from 'react';
import { Player, PromptType, GameMode } from '../types';
import Button from './Button';
import { getPrompt } from '../services/geminiService';
import { audioService } from '../services/audioService';

interface ActionScreenProps {
  players: Player[];
  currentPlayerIndex: number;
  mode: GameMode;
  source?: 'ai' | 'classic';
  onNext: (points: number) => void;
  onExit: () => void;
}

const ActionScreen: React.FC<ActionScreenProps> = ({ players, currentPlayerIndex, mode, source = 'ai', onNext, onExit }) => {
  const [view, setView] = useState<'selection' | 'prompt'>('selection');
  const [promptType, setPromptType] = useState<PromptType | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentPlayer = players[currentPlayerIndex];

  useEffect(() => {
    let interval: any;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  const handleSelection = async (type: PromptType) => {
    audioService.playPop();
    setIsLoading(true);
    setPromptType(type);
    const content = await getPrompt(type, mode, source as 'ai' | 'classic');
    setPrompt(content);
    setIsLoading(false);
    setView('prompt');
    setTimer(type === 'dare' ? 60 : 30);
    setIsTimerActive(true);
    setCopied(false);
  };

  const handleSurprise = async () => {
    audioService.playPop();
    const randomType = Math.random() > 0.5 ? 'truth' : 'dare';
    handleSelection(randomType);
  };

  const handleDone = (success: boolean) => {
    if (success) {
      audioService.playSuccess();
    } else {
      audioService.playSkip();
    }
    setIsTimerActive(false);
    onNext(success ? (promptType === 'dare' ? 2 : 1) : 0);
    setView('selection');
    setPrompt(null);
    setPromptType(null);
  };

  const handleSkipTurn = () => {
    audioService.playSkip();
    setIsTimerActive(false);
    onNext(0);
    setView('selection');
    setPrompt(null);
    setPromptType(null);
  };

  const copyToClipboard = () => {
    audioService.playClick();
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const ScoreFooter = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-950/40 backdrop-blur-3xl px-4 py-8 z-40">
      <div className="container mx-auto max-w-md flex items-center justify-center gap-10 overflow-x-auto no-scrollbar">
        {players.map((p, idx) => (
          <div 
            key={p.id} 
            className={`flex flex-col items-center flex-shrink-0 transition-all duration-500 ${idx === currentPlayerIndex ? 'opacity-100 scale-110' : 'opacity-20 grayscale'}`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shadow-2xl transition-all duration-500 ${idx === currentPlayerIndex ? 'bg-indigo-500 text-white shadow-indigo-500/30' : 'bg-slate-800 text-slate-400'}`}>
              {p.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-[11px] uppercase font-black tracking-widest mt-3 text-white">
              {p.name}
            </span>
            <span className="text-xs font-black text-indigo-400 mt-1">
              {p.score} <span className="text-[9px] opacity-60 uppercase tracking-widest ml-0.5">pts</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-full flex flex-col min-h-screen">
      {/* Header matching screenshot exactly */}
      <div className="absolute top-0 left-0 right-0 z-50 p-6 flex justify-between items-center max-w-lg mx-auto w-full">
        <button 
          onClick={() => { audioService.playClick(); onExit(); }}
          className="bg-slate-800/60 backdrop-blur-xl border border-white/10 text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-700 transition-all active:scale-95 shadow-2xl"
        >
          Exit
        </button>
        <div className="flex gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center pt-28 pb-48 px-6">
        {view === 'selection' ? (
          <div className="w-full max-w-md mx-auto space-y-12 animate-in duration-500">
            <div className="text-center space-y-5">
              <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-slate-800/40 border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">{mode} mode</span>
              </div>
              <div className="space-y-2">
                <h2 className="text-7xl md:text-8xl font-black text-white tracking-tighter leading-none">{currentPlayer.name}</h2>
                <p className="text-slate-400 text-xl font-medium">Ready for a challenge?</p>
              </div>
            </div>

            <div className="space-y-6">
              {mode === 'surprise' ? (
                <div className="flex flex-col items-center">
                  <button 
                    onClick={handleSurprise}
                    disabled={isLoading}
                    className="group relative w-64 h-64 md:w-72 md:h-72 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-[64px] overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.05] active:scale-95 disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative h-full flex flex-col items-center justify-center space-y-4">
                      <span className="text-7xl group-hover:rotate-12 transition-transform duration-500">🎲</span>
                      <div className="text-center">
                        <span className="text-3xl font-black uppercase tracking-tighter text-white block">Surprise Me</span>
                        <span className="text-emerald-100/40 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Creative Wildcard</span>
                      </div>
                    </div>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {/* Truth Card matching screenshot layout */}
                  <button 
                    onClick={() => handleSelection('truth')}
                    disabled={isLoading}
                    className="group relative h-48 md:h-52 bg-slate-800/20 backdrop-blur-md border border-white/5 rounded-[44px] overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative h-full flex flex-col items-center justify-center space-y-4">
                      <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center">
                        {/* Speaker Silhouette Icon */}
                        <svg className="w-10 h-10 text-indigo-400/80" viewBox="0 0 24 24" fill="currentColor">
                           <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                           <path d="M19 14l1.5 1.5M19 18l1.5-1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="text-center">
                        <span className="text-4xl font-black uppercase tracking-tighter text-white block">Truth</span>
                        <span className="text-indigo-400/60 text-[11px] font-black uppercase tracking-[0.25em] mt-1">+1 Point</span>
                      </div>
                    </div>
                  </button>

                  {/* Dare Card matching screenshot layout */}
                  <button 
                    onClick={() => handleSelection('dare')}
                    disabled={isLoading}
                    className="group relative h-48 md:h-52 bg-slate-800/20 backdrop-blur-md border border-white/5 rounded-[44px] overflow-hidden shadow-2xl transition-all duration-500 hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative h-full flex flex-col items-center justify-center space-y-4">
                      <div className="w-20 h-20 bg-pink-500/10 rounded-full flex items-center justify-center">
                        <span className="text-5xl group-hover:scale-110 transition-transform duration-500">🔥</span>
                      </div>
                      <div className="text-center">
                        <span className="text-4xl font-black uppercase tracking-tighter text-white block">Dare</span>
                        <span className="text-pink-400/60 text-[11px] font-black uppercase tracking-[0.25em] mt-1">+2 Points</span>
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleSkipTurn}
              className="w-full py-4 text-slate-500 font-black uppercase tracking-[0.3em] text-[10px] hover:text-rose-400 transition-colors"
            >
              Skip Turn
            </button>
          </div>
        ) : (
          <div className="w-full max-w-md mx-auto space-y-12 animate-in duration-500">
            <div className="text-center space-y-4">
              <div className={`inline-block px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.25em] ${promptType === 'truth' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-pink-500/10 text-pink-400 border border-pink-500/20'}`}>
                {currentPlayer.name}'s {promptType}
              </div>
              <div className="flex flex-col items-center">
                <div className={`text-8xl md:text-9xl font-black tracking-tighter tabular-nums ${timer < 10 ? 'text-rose-500 animate-pulse' : 'text-white'}`}>
                  {timer}
                </div>
                <div className="text-[11px] uppercase text-slate-500 tracking-[0.4em] font-black mt-1">Seconds Left</div>
              </div>
            </div>

            <div className="relative group">
              <div className={`p-10 md:p-14 rounded-[56px] shadow-2xl min-h-[340px] md:min-h-[400px] flex items-center justify-center text-center transition-all duration-700 backdrop-blur-3xl border-2 ${promptType === 'truth' ? 'bg-indigo-900/10 border-indigo-500/20' : 'bg-pink-900/10 border-pink-500/20'}`}>
                <p 
                  key={prompt}
                  className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-white animate-prompt-in"
                >
                  {prompt}
                </p>
              </div>
              
              <div className="absolute -top-5 -right-5 z-50">
                <button 
                  onClick={copyToClipboard}
                  className={`relative w-16 h-16 flex items-center justify-center rounded-[24px] shadow-2xl transition-all duration-500 border-2 active:scale-90 ${copied ? 'bg-green-500 border-green-400 scale-110' : 'bg-slate-800 border-slate-700'}`}
                >
                  <div className={`absolute -top-16 left-1/2 -translate-x-1/2 px-4 py-2 bg-green-500 text-slate-950 font-black text-[10px] uppercase tracking-widest rounded-xl shadow-2xl transition-all duration-300 ${copied ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-50'}`}>
                    Copied
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-green-500 rotate-45" />
                  </div>
                  {copied ? (
                    <svg className="h-8 w-8 text-slate-950" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg className="h-7 w-7 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                      <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Button 
                variant="ghost" 
                onClick={() => handleDone(false)}
                className="py-6 text-[11px] uppercase tracking-[0.25em] border-white/5 bg-slate-900/40 hover:bg-rose-500/10"
              >
                Skip Turn
              </Button>
              <Button 
                variant={promptType === 'truth' ? 'primary' : 'secondary'} 
                onClick={() => handleDone(true)}
                className="py-6 text-[11px] uppercase tracking-[0.25em] shadow-2xl"
              >
                Completed!
              </Button>
            </div>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="fixed inset-0 bg-slate-950/98 backdrop-blur-3xl z-[100] flex flex-col items-center justify-center space-y-10">
          <div className="relative">
            <div className="w-28 h-28 border-4 border-indigo-500/10 rounded-full animate-ping" />
            <div className="absolute inset-0 w-28 h-28 border-4 border-t-indigo-500 rounded-full animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
               <span className="text-5xl">✨</span>
            </div>
          </div>
          <div className="text-center px-10 space-y-4">
            <p className="text-4xl font-black text-white tracking-tighter italic uppercase">Summoning...</p>
            <p className="text-indigo-400/60 text-[11px] font-black uppercase tracking-[0.5em]">Quantum AI Drive</p>
          </div>
        </div>
      )}

      <ScoreFooter />
    </div>
  );
};

export default ActionScreen;
