import React, { useState } from 'react';
import { 
  Zap, 
  Swords, 
  Users, 
  Flame, 
  Sparkles, 
  Award, 
  Play, 
  Radio, 
  Gift, 
  TrendingUp, 
  ShieldCheck, 
  ChevronRight,
  Bot,
  Brain,
  Layers,
  Crown
} from 'lucide-react';
import { User, Category, Tournament } from '../types/quiz';
import { MOCK_CATEGORIES, MOCK_TOURNAMENTS } from '../services/mockData';
import { soundEngine } from '../services/soundEngine';
import confetti from 'canvas-confetti';

interface HomeDashboardProps {
  currentUser: User;
  onStartMatchmaking: (mode: string, category?: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  currentUser,
  onStartMatchmaking,
  onNavigateTab
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('cat-ai');
  const [dailySpinClaimed, setDailySpinClaimed] = useState(false);
  const [spinning, setSpinning] = useState(false);

  const handleDailySpin = () => {
    if (dailySpinClaimed || spinning) return;
    setSpinning(true);
    soundEngine.playCombo();
    setTimeout(() => {
      setSpinning(false);
      setDailySpinClaimed(true);
      soundEngine.playVictory();
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Hero Esports Header & Quick Play Card */}
      <div className="relative rounded-3xl overflow-hidden glass-panel border border-cyan-500/30 p-6 lg:p-10 shadow-neon-cyan">
        
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              SEASON 5: NEON CYBERNETICS IS LIVE
            </div>

            <h1 className="text-3xl lg:text-5xl font-display font-black tracking-tight text-white leading-none">
              DOMINATE THE <br />
              <span className="text-gradient-cyan">AI QUIZ ARENA</span>
            </h1>

            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Test your knowledge in lightning-fast 1v1 speed duels, 100-player knockout Battle Royales, or generated AI subject challenges with live voice hosts.
            </p>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  soundEngine.playPowerup();
                  onStartMatchmaking('1v1', selectedCategory);
                }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-extrabold text-sm text-black shadow-neon-cyan hover:scale-105 transition-all cursor-pointer"
              >
                <Zap className="w-5 h-5 fill-black" />
                QUICK PLAY 1V1 DUEL
              </button>

              <button
                onClick={() => {
                  soundEngine.playTick();
                  onStartMatchmaking('battleroyale');
                }}
                className="flex items-center gap-2.5 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-extrabold text-sm text-white shadow-neon-purple hover:scale-105 transition-all cursor-pointer"
              >
                <Flame className="w-5 h-5 text-pink-300" />
                100-PLAYER BATTLE ROYALE
              </button>

              <button
                onClick={() => onNavigateTab('ai-studio')}
                className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-700 hover:border-cyan-500/50 text-xs font-bold text-slate-200 hover:text-white transition-all"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                CREATE AI QUIZ
              </button>
            </div>
          </div>

          {/* User Stats Card Header */}
          <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-slate-700/80 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl overflow-hidden border-2 ${currentUser.activeFrame || 'border-cyan-400'}`}>
                  <img src={currentUser.avatar} alt={currentUser.username} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base flex items-center gap-1.5">
                    {currentUser.username}
                    <Crown className="w-4 h-4 text-amber-400 fill-amber-400/30" />
                  </h3>
                  <p className="text-xs text-cyan-400 font-semibold">{currentUser.rankTitle} ({currentUser.rating} ELO)</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">WIN RATE</div>
                <div className="text-base font-black text-emerald-400">{currentUser.winRate}%</div>
              </div>
            </div>

            {/* Level Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-slate-300">
                <span>Level {currentUser.level}</span>
                <span className="text-slate-400">{currentUser.xp} / {currentUser.nextLevelXp} XP</span>
              </div>
              <div className="h-2.5 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${(currentUser.xp / currentUser.nextLevelXp) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 text-center pt-2">
              <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 font-semibold">VICTORIES</div>
                <div className="text-sm font-black text-white">{currentUser.victories}</div>
              </div>
              <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 font-semibold">STREAK</div>
                <div className="text-sm font-black text-amber-400">{currentUser.currentStreak} 🔥</div>
              </div>
              <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-800">
                <div className="text-[10px] text-slate-400 font-semibold">GLOBAL RANK</div>
                <div className="text-sm font-black text-purple-400">#42</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Game Modes Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-display font-extrabold text-white flex items-center gap-2">
            <Swords className="w-5 h-5 text-cyan-400" />
            SELECT COMPETITION MODE
          </h2>
          <span className="text-xs text-slate-400 font-medium">All modes feature dynamic anti-cheat protection</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* 1v1 Battle */}
          <div 
            onClick={() => {
              soundEngine.playTick();
              onStartMatchmaking('1v1', selectedCategory);
            }}
            className="group glass-card p-5 rounded-2xl border border-slate-800 hover:border-cyan-400 transition-all cursor-pointer hover:shadow-neon-cyan relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                FAST MATCHMAKING
              </span>
            </div>
            <h3 className="font-bold text-white text-lg group-hover:text-cyan-300 transition-colors">1v1 Speed Duel</h3>
            <p className="text-xs text-slate-400 mt-1">Head-to-head timed battle with live score combo multipliers & power-ups.</p>
          </div>

          {/* Team Battle */}
          <div 
            onClick={() => {
              soundEngine.playTick();
              onStartMatchmaking('team', selectedCategory);
            }}
            className="group glass-card p-5 rounded-2xl border border-slate-800 hover:border-purple-400 transition-all cursor-pointer hover:shadow-neon-purple relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                2v2 / 5v5 SQUAD
              </span>
            </div>
            <h3 className="font-bold text-white text-lg group-hover:text-purple-300 transition-colors">Team Battle Arena</h3>
            <p className="text-xs text-slate-400 mt-1">Coordinate with squad members using live voice chat & team powerups.</p>
          </div>

          {/* Battle Royale */}
          <div 
            onClick={() => {
              soundEngine.playTick();
              onStartMatchmaking('battleroyale');
            }}
            className="group glass-card p-5 rounded-2xl border border-slate-800 hover:border-pink-400 transition-all cursor-pointer hover:shadow-neon-pink relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/30 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-pink-950 text-pink-300 border border-pink-800">
                100 PLAYERS
              </span>
            </div>
            <h3 className="font-bold text-white text-lg group-hover:text-pink-300 transition-colors">Battle Royale</h3>
            <p className="text-xs text-slate-400 mt-1">Multi-stage knockout survival. Answer right or be instantly eliminated.</p>
          </div>

          {/* AI Practice */}
          <div 
            onClick={() => {
              soundEngine.playTick();
              onStartMatchmaking('practice', selectedCategory);
            }}
            className="group glass-card p-5 rounded-2xl border border-slate-800 hover:border-amber-400 transition-all cursor-pointer hover:shadow-neon-gold relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 group-hover:scale-110 transition-transform">
                <Bot className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                ADAPTIVE AI
              </span>
            </div>
            <h3 className="font-bold text-white text-lg group-hover:text-amber-300 transition-colors">AI Solo Practice</h3>
            <p className="text-xs text-slate-400 mt-1">Unlimited practice with question difficulty tuned to your skill rating.</p>
          </div>

        </div>
      </div>

      {/* Featured Quiz Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-display font-extrabold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            QUIZ CATEGORIES
          </h2>
          <span className="text-xs text-cyan-400 font-semibold cursor-pointer hover:underline" onClick={() => onNavigateTab('ai-studio')}>
            + Create Custom Category
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {MOCK_CATEGORIES.map(cat => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundEngine.playTick();
                  setSelectedCategory(cat.id);
                }}
                className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-gradient-to-br from-cyan-950/80 to-slate-900 border-cyan-400 shadow-neon-cyan scale-105' 
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/50'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${cat.color} flex items-center justify-center text-white mb-2 shadow-sm`}>
                  <Brain className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-xs text-white truncate">{cat.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium">{cat.questionCount}+ Questions</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Tournaments Banner & Daily Wheel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Live Esports Tournament Card */}
        <div className="lg:col-span-8 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
              <h3 className="font-bold text-white text-base">FEATURED LIVE TOURNAMENTS</h3>
            </div>
            <button 
              onClick={() => onNavigateTab('tournament')}
              className="text-xs text-cyan-400 font-bold flex items-center gap-1 hover:underline"
            >
              View Tournament Brackets <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOCK_TOURNAMENTS.map(trn => (
              <div key={trn.id} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-red-950 text-red-400 border border-red-800">
                    {trn.status}
                  </span>
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                    <Gift className="w-3.5 h-3.5 text-amber-400" />
                    {trn.prizePool}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{trn.title}</h4>
                  <p className="text-xs text-slate-400">{trn.category} • {trn.format}</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-900">
                  <span className="text-slate-400">{trn.participantsCount}/{trn.maxParticipants} Registered</span>
                  <button
                    onClick={() => onNavigateTab('tournament')}
                    className="px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold hover:bg-cyan-500/30 transition-colors"
                  >
                    Enter Championship
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Reward Spin Wheel Card */}
        <div className="lg:col-span-4 glass-card p-6 rounded-3xl border border-slate-800 flex flex-col justify-between items-center text-center space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1 text-amber-400 text-xs font-black uppercase tracking-wider">
              <Gift className="w-4 h-4" /> DAILY REWARD WHEEL
            </div>
            <h3 className="font-bold text-white text-base">Claim Free Coins & XP</h3>
          </div>

          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className={`w-full h-full rounded-full border-4 border-amber-400/50 bg-gradient-to-tr from-amber-950 to-slate-900 flex items-center justify-center shadow-neon-gold ${spinning ? 'animate-spin-slow' : ''}`}>
              <Crown className="w-10 h-10 text-amber-400" />
            </div>
          </div>

          <button
            onClick={handleDailySpin}
            disabled={dailySpinClaimed || spinning}
            className={`w-full py-3 rounded-2xl font-extrabold text-xs transition-all ${
              dailySpinClaimed 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black shadow-neon-gold hover:scale-105'
            }`}
          >
            {spinning ? 'SPINNING WHEEL...' : dailySpinClaimed ? 'CLAIMED TODAY ✓' : 'SPIN FOR +500 COINS'}
          </button>
        </div>

      </div>

    </div>
  );
};
