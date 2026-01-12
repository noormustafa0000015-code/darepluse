
import React from 'react';
import Button from './Button';
import { audioService } from '../services/audioService';

interface RulesScreenProps {
  onBack: () => void;
}

const RulesScreen: React.FC<RulesScreenProps> = ({ onBack }) => {
  const modes = [
    { icon: '👥', title: 'Friends', desc: 'The classic group experience. Funny, safe, and perfect for chilling with your besties.' },
    { icon: '❤️', title: 'Couples', desc: 'Sweet and romantic challenges designed to build connections and share sweet moments.' },
    { icon: '🎉', title: 'Party', desc: 'High energy, outgoing dares and social questions to get the whole room moving.' },
    { icon: '🍦', title: 'Kids', desc: 'Strictly safe and imaginative fun for children. No physical risks, just silly business!' },
    { icon: '🎲', title: 'Surprise', desc: 'The AI Wildcard. Expect quirky, weirdly specific, and totally unpredictable prompts.' }
  ];

  return (
    <div className="w-full max-w-md mx-auto space-y-8 animate-in slide-in-from-right duration-500 py-10 px-2">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 uppercase italic tracking-tighter">
          How To Play
        </h1>
        <p className="text-slate-400 text-sm">Everything you need to know to win.</p>
      </div>

      <section className="space-y-4">
        <div className="bg-slate-900/50 border border-white/5 rounded-3xl p-6 space-y-4 shadow-xl">
          <h2 className="text-indigo-400 font-black uppercase text-xs tracking-[0.2em]">Basic Rules</h2>
          <ul className="space-y-3 text-slate-300 text-sm leading-relaxed">
            <li className="flex gap-3">
              <span className="text-indigo-500 font-bold">01.</span>
              <span>On your turn, choose between a <strong className="text-white">Truth</strong> or a <strong className="text-white">Dare</strong>.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-indigo-500 font-bold">02.</span>
              <span>Complete the challenge to earn points and pass the phone to the next player.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-indigo-500 font-bold">03.</span>
              <span>The game ends after <strong className="text-white">3 rounds</strong>. The player with the highest score is the Ultimate Champion!</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-indigo-400 font-black uppercase text-xs tracking-[0.2em] ml-4">Scoring</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-2xl p-4 text-center">
            <div className="text-2xl font-black text-white">1pt</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mt-1">Truth</div>
          </div>
          <div className="bg-pink-500/10 border border-pink-500/20 rounded-2xl p-4 text-center">
            <div className="text-2xl font-black text-white">2pts</div>
            <div className="text-[10px] font-black uppercase tracking-widest text-pink-400 mt-1">Dare</div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-indigo-400 font-black uppercase text-xs tracking-[0.2em] ml-4">Game Modes</h2>
        <div className="space-y-3">
          {modes.map((m, i) => (
            <div key={i} className="flex gap-4 p-4 bg-slate-900/30 border border-white/5 rounded-2xl hover:bg-slate-800/50 transition-colors">
              <div className="text-2xl flex-shrink-0">{m.icon}</div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-200 text-sm">{m.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="pt-4">
        <Button 
          variant="primary" 
          className="w-full py-4 text-lg rounded-[24px]" 
          onClick={() => { audioService.playClick(); onBack(); }}
        >
          Got It!
        </Button>
      </div>
    </div>
  );
};

export default RulesScreen;
