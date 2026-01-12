
import React, { useState } from 'react';
import { GameState, Player, GameMode } from './types';
import PlayerSetup from './components/PlayerSetup';
import ActionScreen from './components/ActionScreen';
import SummaryScreen from './components/SummaryScreen';
import RulesScreen from './components/RulesScreen';

const MAX_ROUNDS = 3;

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('setup');
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameMode, setGameMode] = useState<GameMode>('friends');
  const [promptSource, setPromptSource] = useState<'ai' | 'classic'>('ai');
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [turnsCompleted, setTurnsCompleted] = useState(0);

  const startGame = (initialPlayers: Player[], mode: GameMode, source: 'ai' | 'classic' = 'ai') => {
    const resetPlayers = initialPlayers.map(p => ({ ...p, score: 0 }));
    setPlayers(resetPlayers);
    setGameMode(mode);
    setPromptSource(source);
    setGameState('playing');
    setCurrentPlayerIndex(0);
    setTurnsCompleted(0);
  };

  const nextTurn = (points: number) => {
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex].score += points;
    setPlayers(updatedPlayers);
    
    const nextTurnsCompleted = turnsCompleted + 1;
    const totalPossibleTurns = players.length * MAX_ROUNDS;

    if (nextTurnsCompleted >= totalPossibleTurns) {
      setGameState('result');
    } else {
      setTurnsCompleted(nextTurnsCompleted);
      setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
    }
  };

  const handlePlayAgain = () => {
    setPlayers(p => p.map(player => ({ ...player, score: 0 })));
    setTurnsCompleted(0);
    setCurrentPlayerIndex(0);
    setGameState('playing');
  };

  const resetGame = () => {
    // Removed confirm() to fix "Exit button not working" issues on mobile/embedded browsers
    setGameState('setup');
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setTurnsCompleted(0);
  };

  return (
    <div className="h-[100dvh] w-full bg-[#020617] text-slate-50 flex flex-col relative overflow-hidden">
      {/* Immersive Background Auras */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute -top-1/4 -left-1/4 w-full h-full transition-all duration-1000 blur-[160px] rounded-full opacity-20 animate-aura ${
          gameMode === 'couples' ? 'bg-rose-600' : 
          gameMode === 'kids' ? 'bg-cyan-500' : 
          gameMode === 'surprise' ? 'bg-emerald-500' :
          'bg-indigo-600'
        }`} />
        <div className={`absolute -bottom-1/4 -right-1/4 w-full h-full transition-all duration-1000 blur-[160px] rounded-full opacity-15 animate-aura ${
          gameMode === 'party' ? 'bg-amber-600' : 
          gameMode === 'kids' ? 'bg-lime-500' : 
          gameMode === 'surprise' ? 'bg-teal-500' :
          'bg-purple-600'
        }`} style={{ animationDelay: '-10s' }} />
      </div>

      <main className="relative z-10 flex-1 container mx-auto px-4 flex flex-col max-w-lg overflow-y-auto no-scrollbar">
        {gameState === 'setup' && (
          <PlayerSetup 
            onStart={startGame} 
            onShowRules={() => setGameState('rules')}
          />
        )}

        {gameState === 'rules' && (
          <RulesScreen onBack={() => setGameState('setup')} />
        )}

        {gameState === 'playing' && (
          <ActionScreen 
            players={players} 
            mode={gameMode}
            source={promptSource}
            currentPlayerIndex={currentPlayerIndex} 
            onNext={nextTurn}
            onExit={resetGame}
          />
        )}

        {gameState === 'result' && (
          <SummaryScreen 
            players={players}
            onPlayAgain={handlePlayAgain}
            onNewGame={() => setGameState('setup')}
          />
        )}
      </main>
    </div>
  );
};

export default App;
