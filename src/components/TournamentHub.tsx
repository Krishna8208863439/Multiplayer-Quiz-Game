import React, { useState } from 'react';
import { Award, Trophy, Users, Calendar, Plus, Crown, Sparkles, CheckCircle } from 'lucide-react';
import { Tournament, User } from '../types/quiz';
import { MOCK_TOURNAMENTS } from '../services/mockData';
import { soundEngine } from '../services/soundEngine';

interface TournamentHubProps {
  currentUser: User;
  onSelectMatch: (tournamentId: string) => void;
}

export const TournamentHub: React.FC<TournamentHubProps> = ({ currentUser, onSelectMatch }) => {
  const [tournaments, setTournaments] = useState<Tournament[]>(MOCK_TOURNAMENTS);
  const [selectedTrn, setSelectedTrn] = useState<Tournament>(MOCK_TOURNAMENTS[0]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Tournament Form State
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Artificial Intelligence');
  const [newPrize, setNewPrize] = useState('10,000 Coins');
  const [newMax, setNewMax] = useState('32');

  const handleCreateTournament = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playVictory();
    const created: Tournament = {
      id: `trn-${Date.now()}`,
      title: newTitle || 'Custom Cyber Championship',
      category: newCategory,
      prizePool: newPrize,
      prizeCoins: 10000,
      participantsCount: 1,
      maxParticipants: parseInt(newMax) || 32,
      startTime: 'Tomorrow, 18:00 UTC',
      format: 'Knockout Bracket',
      status: 'Upcoming',
      bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80',
      bracketMatches: []
    };

    setTournaments([created, ...tournaments]);
    setSelectedTrn(created);
    setShowCreateModal(false);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase">
              ESPORTS CHAMPIONSHIPS
            </span>
          </div>
          <h1 className="text-3xl font-display font-black text-white mt-1">TOURNAMENT BRACKET HUB</h1>
          <p className="text-xs text-slate-400">Compete in structured knockout leagues for Web3 trophies & massive coin prize pools.</p>
        </div>

        {currentUser.role === 'organizer' || currentUser.role === 'admin' ? (
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-extrabold text-xs shadow-neon-gold hover:scale-105 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> CREATE TOURNAMENT
          </button>
        ) : (
          <div className="text-xs text-slate-400 bg-slate-900/80 px-3 py-2 rounded-xl border border-slate-800">
            Organizers & Admins can host custom leagues
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left List of Tournaments */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">AVAILABLE LEAGUES</h3>

          {tournaments.map(trn => {
            const isSelected = selectedTrn.id === trn.id;
            return (
              <div
                key={trn.id}
                onClick={() => {
                  soundEngine.playTick();
                  setSelectedTrn(trn);
                }}
                className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                  isSelected 
                    ? 'bg-gradient-to-br from-amber-950/40 to-slate-900 border-amber-400 shadow-neon-gold' 
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                    trn.status === 'Live' ? 'bg-red-950 text-red-400 border border-red-800 animate-pulse' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {trn.status}
                  </span>
                  <span className="text-xs font-bold text-amber-300">{trn.prizePool}</span>
                </div>

                <h4 className="font-bold text-sm text-white">{trn.title}</h4>
                <p className="text-xs text-slate-400">{trn.category} • {trn.format}</p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/80">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-cyan-400" /> {trn.participantsCount}/{trn.maxParticipants}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-purple-400" /> {trn.startTime}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Active Tournament Bracket View */}
        <div className="lg:col-span-8 glass-card p-6 lg:p-8 rounded-3xl border border-slate-800 space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase">{selectedTrn.category}</span>
              <h2 className="text-xl font-display font-black text-white">{selectedTrn.title}</h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">PRIZE POOL</div>
              <div className="text-lg font-black text-amber-300">{selectedTrn.prizePool}</div>
            </div>
          </div>

          {/* Interactive Knockout Bracket Tree Diagram */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" /> KNOCKOUT BRACKET TREE (SEMI-FINALS & FINALS)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-900">
              
              {/* Semi Final 1 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="text-[10px] font-black text-cyan-400 uppercase">SEMI-FINAL MATCH #1</div>
                
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-cyan-500/40">
                  <div className="flex items-center gap-2">
                    <img src={currentUser.avatar} alt="User" className="w-6 h-6 rounded-full" />
                    <span className="text-xs font-bold text-white">{currentUser.username} (You)</span>
                  </div>
                  <span className="text-xs font-black text-cyan-400">1450</span>
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-[10px] font-bold">N</div>
                    <span className="text-xs font-bold text-slate-300">NeuroByte</span>
                  </div>
                  <span className="text-xs font-black text-slate-400">1200</span>
                </div>

                <button
                  onClick={() => onSelectMatch(selectedTrn.id)}
                  className="w-full py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold hover:bg-cyan-500/30 transition-colors"
                >
                  PLAY SEMI-FINAL MATCH
                </button>
              </div>

              {/* Semi Final 2 */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="text-[10px] font-black text-purple-400 uppercase">SEMI-FINAL MATCH #2</div>
                
                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] font-bold">Q</div>
                    <span className="text-xs font-bold text-slate-300">QuantumVortex</span>
                  </div>
                  <span className="text-xs font-black text-slate-400">1380</span>
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-pink-600 flex items-center justify-center text-[10px] font-bold">G</div>
                    <span className="text-xs font-bold text-slate-300">GlitchHunter</span>
                  </div>
                  <span className="text-xs font-black text-slate-400">950</span>
                </div>

                <div className="w-full py-2 rounded-xl bg-slate-800 text-slate-400 text-center text-xs font-bold">
                  IN PROGRESS
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Organizer Create Tournament Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-3xl border border-amber-400/50 p-6 space-y-4 shadow-neon-gold">
            <h3 className="text-xl font-display font-black text-white flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" /> CREATE TOURNAMENT LEAGUE
            </h3>

            <form onSubmit={handleCreateTournament} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-300">Tournament Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grand AI Cyber Showdown"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full mt-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-amber-400 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300">Category</label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    className="w-full mt-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none"
                  >
                    <option>Artificial Intelligence</option>
                    <option>Technology & Code</option>
                    <option>Science & Physics</option>
                    <option>World History</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300">Max Players</label>
                  <select
                    value={newMax}
                    onChange={e => setNewMax(e.target.value)}
                    className="w-full mt-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none"
                  >
                    <option>16</option>
                    <option>32</option>
                    <option>64</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Prize Pool</label>
                <input
                  type="text"
                  placeholder="e.g. 50,000 Coins + NFT Crest"
                  value={newPrize}
                  onChange={e => setNewPrize(e.target.value)}
                  className="w-full mt-1 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 font-extrabold text-xs text-black shadow-neon-gold"
                >
                  PUBLISH LEAGUE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
