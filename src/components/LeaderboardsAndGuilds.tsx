import React, { useState } from 'react';
import { Trophy, Shield, Search, Globe, Users, Flame, Crown, Medal } from 'lucide-react';
import { User } from '../types/quiz';
import { soundEngine } from '../services/soundEngine';

interface LeaderboardsAndGuildsProps {
  currentUser: User;
}

export const LeaderboardsAndGuilds: React.FC<LeaderboardsAndGuildsProps> = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState<'global' | 'country' | 'school' | 'guilds'>('global');
  const [searchQuery, setSearchQuery] = useState('');

  const mockLeaderboard = [
    { rank: 1, name: 'CyberTitan_X', rating: 2890, winRate: 88.5, streak: 34, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' },
    { rank: 2, name: 'QuantumVortex', rating: 2750, winRate: 84.2, streak: 22, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
    { rank: 3, name: 'NeuroByte_AI', rating: 2610, winRate: 81.0, streak: 18, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100' },
    { rank: 4, name: currentUser.username, rating: currentUser.rating, winRate: currentUser.winRate, streak: currentUser.currentStreak, avatar: currentUser.avatar, isSelf: true },
    { rank: 5, name: 'GlitchHunter', rating: 1810, winRate: 72.0, streak: 9, avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-black uppercase">
              HALL OF FAME
            </span>
          </div>
          <h1 className="text-3xl font-display font-black text-white mt-1">LEADERBOARDS & CLANS</h1>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          {[
            { id: 'global' as const, label: 'Global Rank', icon: Globe },
            { id: 'country' as const, label: 'Country', icon: Trophy },
            { id: 'school' as const, label: 'University', icon: Medal },
            { id: 'guilds' as const, label: 'Clans & Guilds', icon: Shield },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playTick();
                setActiveTab(item.id);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === item.id 
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/40' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <item.icon className="w-4 h-4" /> {item.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab !== 'guilds' ? (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search player handle..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none focus:border-cyan-400"
              />
            </div>
            <span className="text-xs text-slate-400 font-semibold">Updated live every 60 seconds</span>
          </div>

          <div className="space-y-2">
            {mockLeaderboard.map((item) => (
              <div
                key={item.rank}
                className={`p-3.5 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                  item.isSelf 
                    ? 'bg-cyan-950/60 border-cyan-400 shadow-neon-cyan' 
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center ${
                    item.rank === 1 ? 'bg-amber-400 text-black shadow-neon-gold' :
                    item.rank === 2 ? 'bg-slate-300 text-black' :
                    item.rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    #{item.rank}
                  </div>

                  <div className="w-9 h-9 rounded-xl border border-slate-700 overflow-hidden">
                    <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      {item.name}
                      {item.isSelf && <span className="bg-cyan-500 text-black text-[9px] font-black px-1 rounded">YOU</span>}
                    </div>
                    <div className="text-xs text-slate-400 font-medium">{item.winRate}% Win Rate</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-right">
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">STREAK</div>
                    <div className="text-xs font-black text-amber-400">{item.streak} 🔥</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase">RATING ELO</div>
                    <div className="text-sm font-black text-cyan-400">{item.rating}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Guilds / Clans Hub */
        <div className="glass-card p-6 rounded-3xl border border-purple-500/40 space-y-6 shadow-neon-purple">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-lg flex items-center gap-2">
              <Shield className="w-5 h-5 text-purple-400" /> ACTIVE CLANS & GUILD WARS
            </h3>
            <button className="px-4 py-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold hover:bg-purple-500/30">
              + CREATE NEW CLAN
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'Cyber Titans [CYBR]', members: '48/50', rank: '#1 Guild', score: '184,500 Pts', leader: 'ApexQuizzer' },
              { name: 'Quantum Overlords [QNTM]', members: '42/50', rank: '#2 Guild', score: '152,000 Pts', leader: 'QuantumVortex' },
            ].map((guild, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 font-black text-[10px] border border-purple-800">
                    {guild.rank}
                  </span>
                  <span className="text-xs font-bold text-cyan-400">{guild.score}</span>
                </div>
                <h4 className="font-bold text-base text-white">{guild.name}</h4>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>Leader: {guild.leader}</span>
                  <span>{guild.members} Members</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
