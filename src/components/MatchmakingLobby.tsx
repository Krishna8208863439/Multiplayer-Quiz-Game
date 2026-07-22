import React, { useState, useEffect } from 'react';
import { ShieldCheck, Wifi, Users, Swords, Bot, CheckCircle, XCircle } from 'lucide-react';
import { User, MatchPlayer } from '../types/quiz';
import { soundEngine } from '../services/soundEngine';
import { speechEngine } from '../services/speechEngine';

interface MatchmakingLobbyProps {
  currentUser: User;
  mode: string;
  category: string;
  onMatchFound: (opponents: MatchPlayer[]) => void;
  onCancel: () => void;
}

export const MatchmakingLobby: React.FC<MatchmakingLobbyProps> = ({
  currentUser,
  mode,
  category,
  onMatchFound,
  onCancel
}) => {
  const [matchStatus, setMatchStatus] = useState<'searching' | 'found' | 'ready'>('searching');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [region, setRegion] = useState('US-East (Virginia)');
  const [opponents, setOpponents] = useState<MatchPlayer[]>([]);

  useEffect(() => {
    speechEngine.speak(`Searching for competitive opponents in ${category}`);

    // Timer counter
    const interval = setInterval(() => {
      setElapsedSec(prev => {
        soundEngine.playTick();
        return prev + 1;
      });
    }, 1000);

    // Simulate match found after 3 seconds
    const timeout = setTimeout(() => {
      soundEngine.playVictory();
      setMatchStatus('found');

      const mockOpponents: MatchPlayer[] = mode === 'battleroyale' 
        ? Array.from({ length: 99 }, (_, i) => ({
            id: `bot-${i + 1}`,
            name: `Player_${i + 101}`,
            avatar: `https://images.unsplash.com/photo-${1500000000000 + i * 1000}?w=100&auto=format&fit=crop&q=80`,
            score: 0,
            streak: 0,
            isBot: i > 2,
            status: 'alive'
          }))
        : [
            {
              id: 'opp-101',
              name: 'VortexSniper_99',
              avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
              score: 0,
              streak: 0,
              isBot: false,
              status: 'alive'
            }
          ];

      setOpponents(mockOpponents);
      speechEngine.speak("Match Found! Prepare for battle!");

      setTimeout(() => {
        onMatchFound(mockOpponents);
      }, 2000);
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4">
      <div className="w-full max-w-xl glass-panel rounded-3xl border border-cyan-500/40 p-8 text-center space-y-6 shadow-neon-cyan relative overflow-hidden">
        
        {/* Ambient Radar Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Title */}
        <div className="space-y-1">
          <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-400 text-xs font-black uppercase tracking-wider">
            FAIR PLAY SBMM ENABLED
          </span>
          <h2 className="text-2xl lg:text-3xl font-display font-black text-white">
            {matchStatus === 'searching' ? 'FINDING COMPETITIVE MATCH' : 'MATCH CONFIRMED!'}
          </h2>
          <p className="text-xs text-slate-400">
            Category: <span className="text-cyan-300 font-bold">{category}</span> • Mode: <span className="text-purple-300 font-bold uppercase">{mode}</span>
          </p>
        </div>

        {/* Animated Matchmaking Radar Ring */}
        <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
          <div className={`absolute inset-0 rounded-full border-2 border-cyan-500/40 ${matchStatus === 'searching' ? 'animate-ping' : ''}`}></div>
          <div className="absolute inset-2 rounded-full border border-dashed border-cyan-400/60 animate-spin-slow"></div>
          
          <div className="w-24 h-24 rounded-full bg-slate-900/90 border-2 border-cyan-400 flex flex-col items-center justify-center shadow-neon-cyan">
            {matchStatus === 'searching' ? (
              <>
                <Swords className="w-8 h-8 text-cyan-400 animate-bounce" />
                <span className="text-xs font-bold text-slate-300 mt-1">{elapsedSec}s</span>
              </>
            ) : (
              <>
                <CheckCircle className="w-10 h-10 text-emerald-400 animate-pulse" />
                <span className="text-[10px] font-black text-emerald-300">READY</span>
              </>
            )}
          </div>
        </div>

        {/* Match Details Grid */}
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-cyan-400/50 overflow-hidden">
              <img src={currentUser.avatar} alt={currentUser.username} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">{currentUser.username}</div>
              <div className="text-[10px] text-cyan-400 font-semibold">{currentUser.rating} ELO</div>
            </div>
          </div>

          <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800 flex items-center gap-3">
            {matchStatus === 'searching' ? (
              <div className="w-full flex items-center justify-center gap-2 text-xs text-slate-400 font-bold py-2">
                <Bot className="w-4 h-4 animate-spin text-purple-400" /> Searching player...
              </div>
            ) : (
              <>
                <div className="w-9 h-9 rounded-xl border border-pink-400/50 overflow-hidden">
                  <img src={opponents[0]?.avatar} alt="Opponent" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{opponents[0]?.name}</div>
                  <div className="text-[10px] text-pink-400 font-semibold">1820 ELO</div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Server & Anti-cheat Info */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5 text-emerald-400" /> 18ms Ping ({region})
          </div>
          <div className="flex items-center gap-1 text-purple-400">
            <ShieldCheck className="w-3.5 h-3.5" /> Anti-Cheat Secured
          </div>
        </div>

        {/* Cancel Button */}
        {matchStatus === 'searching' && (
          <button
            onClick={onCancel}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-300 transition-colors cursor-pointer"
          >
            Cancel Matchmaking
          </button>
        )}

      </div>
    </div>
  );
};
