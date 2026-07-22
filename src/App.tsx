import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeDashboard } from './components/HomeDashboard';
import { MatchmakingLobby } from './components/MatchmakingLobby';
import { GameplayArena } from './components/GameplayArena';
import { BattleRoyaleArena } from './components/BattleRoyaleArena';
import { TournamentHub } from './components/TournamentHub';
import { AiQuizStudio } from './components/AiQuizStudio';
import { ArVrQuizArena } from './components/ArVrQuizArena';
import { AiCoachAnalytics } from './components/AiCoachAnalytics';
import { LeaderboardsAndGuilds } from './components/LeaderboardsAndGuilds';
import { Web3RewardVault } from './components/Web3RewardVault';
import { LiveStreamSpectator } from './components/LiveStreamSpectator';
import { AdminConsole } from './components/AdminConsole';

import { User, UserRole, MatchPlayer, Question } from './types/quiz';
import { MOCK_USERS } from './services/mockData';

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS.player);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [matchMode, setMatchMode] = useState<string>('1v1');
  const [selectedCategory, setSelectedCategory] = useState<string>('Artificial Intelligence');
  const [opponents, setOpponents] = useState<MatchPlayer[]>([]);
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);

  const handleSwitchRole = (role: UserRole) => {
    setCurrentUser(MOCK_USERS[role] || MOCK_USERS.player);
  };

  const handleStartMatchmaking = (mode: string, category?: string) => {
    setMatchMode(mode);
    if (category) setSelectedCategory(category);
    if (mode === 'battleroyale') {
      setActiveTab('battleroyale');
    } else {
      setActiveTab('matchmaking');
    }
  };

  const handleMatchFound = (opps: MatchPlayer[]) => {
    setOpponents(opps);
    setActiveTab('gameplay');
  };

  const handleStartCustomQuiz = (questions: Question[]) => {
    setCustomQuestions(questions);
    setActiveTab('gameplay');
  };

  const handleFinishMatch = (userScore: number, isWinner: boolean) => {
    setCurrentUser(prev => ({
      ...prev,
      xp: prev.xp + Math.floor(userScore / 2),
      coins: prev.coins + (isWinner ? 250 : 50),
      gamesPlayed: prev.gamesPlayed + 1,
      victories: isWinner ? prev.victories + 1 : prev.victories,
      currentStreak: isWinner ? prev.currentStreak + 1 : 0
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090e] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      
      {/* Top Navbar */}
      <Navbar
        currentUser={currentUser}
        onSwitchRole={handleSwitchRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6">
        
        {activeTab === 'home' && (
          <HomeDashboard
            currentUser={currentUser}
            onStartMatchmaking={handleStartMatchmaking}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'matchmaking' && (
          <MatchmakingLobby
            currentUser={currentUser}
            mode={matchMode}
            category={selectedCategory}
            onMatchFound={handleMatchFound}
            onCancel={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'gameplay' && (
          <GameplayArena
            currentUser={currentUser}
            opponents={opponents}
            category={selectedCategory}
            customQuestions={customQuestions}
            onFinishMatch={handleFinishMatch}
          />
        )}

        {activeTab === 'battleroyale' && (
          <BattleRoyaleArena
            currentUser={currentUser}
            onExit={() => setActiveTab('home')}
          />
        )}

        {activeTab === 'tournament' && (
          <TournamentHub
            currentUser={currentUser}
            onSelectMatch={(trnId) => handleStartMatchmaking('1v1', 'Artificial Intelligence')}
          />
        )}

        {activeTab === 'ai-studio' && (
          <AiQuizStudio
            onStartQuiz={handleStartCustomQuiz}
          />
        )}

        {activeTab === 'arvr' && (
          <ArVrQuizArena />
        )}

        {activeTab === 'coach' && (
          <AiCoachAnalytics />
        )}

        {activeTab === 'leaderboards' && (
          <LeaderboardsAndGuilds currentUser={currentUser} />
        )}

        {activeTab === 'vault' && (
          <Web3RewardVault currentUser={currentUser} />
        )}

        {activeTab === 'spectate' && (
          <LiveStreamSpectator />
        )}

        {activeTab === 'admin' && (
          <AdminConsole />
        )}

      </main>

      {/* Persistent Bottom Bar for Quick Navigation */}
      <footer className="glass-panel border-t border-slate-800/80 py-4 px-4 text-center text-xs text-slate-500 flex flex-wrap items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        <div>
          <span className="font-bold text-slate-300">QuizBattle AI Platform</span> • Enterprise Grade Real-Time Multiplayer Esports System
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveTab('leaderboards')} className="hover:text-cyan-400">Leaderboards</button>
          <button onClick={() => setActiveTab('spectate')} className="hover:text-cyan-400">Live Streams</button>
          <button onClick={() => setActiveTab('admin')} className="hover:text-cyan-400">Admin</button>
        </div>
      </footer>

    </div>
  );
};

export default App;
