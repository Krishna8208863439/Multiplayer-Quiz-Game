import React, { useState, useEffect } from 'react';
import { Flame, ShieldAlert, Skull, Users, Crown, ArrowLeft } from 'lucide-react';
import { User, MatchPlayer } from '../types/quiz';
import { soundEngine } from '../services/soundEngine';
import { speechEngine } from '../services/speechEngine';
import confetti from 'canvas-confetti';

interface BattleRoyaleArenaProps {
  currentUser: User;
  onExit: () => void;
}

export const BattleRoyaleArena: React.FC<BattleRoyaleArenaProps> = ({ currentUser, onExit }) => {
  const [round, setRound] = useState(1);
  const [aliveCount, setAliveCount] = useState(100);
  const [eliminationLogs, setEliminationLogs] = useState<string[]>([
    'Match Initialized: 100 Players dropped into Cyber Quiz Arena',
  ]);
  const [players, setPlayers] = useState<MatchPlayer[]>(
    Array.from({ length: 100 }, (_, i) => ({
      id: `p-${i + 1}`,
      name: i === 0 ? currentUser.username : `Player_${i + 1}`,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + (i % 10) * 1000}?w=100&auto=format&fit=crop&q=80`,
      score: 0,
      streak: 0,
      isBot: i !== 0,
      status: 'alive'
    }))
  );
  const [isUserAlive, setIsUserAlive] = useState(true);

  useEffect(() => {
    speechEngine.speak("100 Player Battle Royale commenced! Round 1 elimination starting!");

    const roundInterval = setInterval(() => {
      setRound(prevRound => {
        if (prevRound >= 4) {
          clearInterval(roundInterval);
          soundEngine.playVictory();
          speechEngine.speak(`Battle Royale Finished! Victory claimed!`);
          confetti({ particleCount: 120, spread: 90 });
          return 4;
        }

        const nextRound = prevRound + 1;
        soundEngine.playPowerup();

        setPlayers(prevPlayers => {
          let elimCount = 0;
          const updated = prevPlayers.map(p => {
            if (p.status === 'alive' && p.id !== 'p-1' && Math.random() > 0.45) {
              elimCount++;
              return { ...p, status: 'eliminated' as const };
            }
            return p;
          });

          setAliveCount(prev => Math.max(1, prev - elimCount));
          setEliminationLogs(prev => [
            `Round ${nextRound}: ${elimCount} players eliminated in the red zone!`,
            ...prev
          ]);

          speechEngine.speak(`Round ${nextRound}! ${100 - (prevPlayers.length - elimCount)} players remaining!`);
          return updated;
        });

        return nextRound;
      });
    }, 4000);

    return () => clearInterval(roundInterval);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="glass-panel p-6 rounded-3xl border border-pink-500/40 flex flex-wrap items-center justify-between gap-4 shadow-neon-pink">
        <div className="flex items-center gap-3">
          <button onClick={onExit} className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase bg-pink-950 text-pink-400 border border-pink-800">
                ROUND {round} / 4
              </span>
              <h2 className="text-xl font-display font-black text-white">100-PLAYER BATTLE ROYALE</h2>
            </div>
            <p className="text-xs text-slate-400">Shrinking Safe Zone • Knockout Survival</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-bold uppercase">PLAYERS ALIVE</div>
            <div className="text-2xl font-black text-pink-400 flex items-center gap-1">
              <Users className="w-5 h-5" /> {aliveCount} / 100
            </div>
          </div>
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-bold uppercase">YOUR RANK</div>
            <div className="text-2xl font-black text-emerald-400">#{isUserAlive ? Math.min(aliveCount, 12) : 45}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* 100 Player Grid Visualizer */}
        <div className="lg:col-span-8 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Flame className="w-4 h-4 text-pink-400" /> ARENA ELIMINATION GRID
            </h3>
            <span className="text-xs text-slate-400">● Alive (Green) • 🕱 Eliminated (Dark)</span>
          </div>

          <div className="grid grid-cols-10 gap-2 p-2 bg-slate-950 rounded-2xl border border-slate-900 max-h-96 overflow-y-auto">
            {players.map((p, idx) => (
              <div
                key={p.id}
                title={`${p.name} (${p.status})`}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-[9px] font-black border transition-all ${
                  p.id === 'p-1' 
                    ? 'bg-cyan-500 text-black border-cyan-300 ring-2 ring-cyan-400 shadow-neon-cyan' 
                    : p.status === 'alive'
                    ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                    : 'bg-slate-950 border-slate-900 text-slate-700 opacity-40'
                }`}
              >
                {p.id === 'p-1' ? 'YOU' : p.status === 'alive' ? `#${idx + 1}` : '🕱'}
              </div>
            ))}
          </div>
        </div>

        {/* Live Knockout Feed */}
        <div className="lg:col-span-4 glass-card p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-white text-sm flex items-center gap-2 mb-3">
              <Skull className="w-4 h-4 text-red-400" /> KNOCKOUT AUDIT FEED
            </h3>
            
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {eliminationLogs.map((log, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-pink-400 flex-shrink-0 mt-0.5" />
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onExit}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 font-extrabold text-xs text-white shadow-neon-pink cursor-pointer mt-4"
          >
            RETURN TO LOBBY
          </button>
        </div>

      </div>

    </div>
  );
};
