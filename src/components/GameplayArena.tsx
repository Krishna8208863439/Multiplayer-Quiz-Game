import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Clock, 
  Flame, 
  Snowflake, 
  Shield, 
  Lightbulb, 
  CheckCircle2, 
  XCircle, 
  Award, 
  ArrowRight, 
  RotateCcw,
  Sparkles,
  Bot,
  Terminal,
  Volume2
} from 'lucide-react';
import { User, Question, MatchPlayer, PowerUpType } from '../types/quiz';
import { MOCK_QUESTIONS, MOCK_POWERUPS } from '../services/mockData';
import { soundEngine } from '../services/soundEngine';
import { speechEngine } from '../services/speechEngine';
import { antiCheatEngine } from '../services/antiCheatEngine';
import confetti from 'canvas-confetti';

interface GameplayArenaProps {
  currentUser: User;
  opponents: MatchPlayer[];
  category: string;
  customQuestions?: Question[];
  onFinishMatch: (userScore: number, isWinner: boolean) => void;
}

export const GameplayArena: React.FC<GameplayArenaProps> = ({
  currentUser,
  opponents,
  category,
  customQuestions,
  onFinishMatch
}) => {
  const questions: Question[] = customQuestions && customQuestions.length > 0 
    ? customQuestions 
    : MOCK_QUESTIONS;

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [userStreak, setUserStreak] = useState(0);
  const [oppScore, setOppScore] = useState(0);
  const [oppStreak, setOppStreak] = useState(0);

  const [timeLeft, setTimeLeft] = useState(15);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [disabledOptions, setDisabledOptions] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [matchEnded, setMatchEnded] = useState(false);

  // Powerups State
  const [doubleActive, setDoubleActive] = useState(false);
  const [shieldActive, setShieldActive] = useState(false);
  const [oppFrozen, setOppFrozen] = useState(false);

  const currentQ = questions[currentQIndex];
  const mainOpponent = opponents[0] || { name: 'CyberBot_X', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100' };

  // Anti-cheat listener
  useEffect(() => {
    antiCheatEngine.initListeners(currentUser.id, currentUser.username, (log) => {
      speechEngine.speak("Warning: Anti-cheat system detected tab switch!");
    });
  }, []);

  // Announce Question
  useEffect(() => {
    if (!matchEnded && currentQ) {
      speechEngine.announceQuestion(currentQIndex + 1, currentQ.category);
    }
  }, [currentQIndex, matchEnded]);

  // Main Timer Loop
  useEffect(() => {
    if (matchEnded || isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        if (prev <= 5) soundEngine.playTick();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQIndex, isAnswered, matchEnded]);

  // Simulate Opponent Behavior
  useEffect(() => {
    if (isAnswered || matchEnded || oppFrozen) return;

    const oppDelay = Math.floor(Math.random() * 4000) + 3000;
    const oppTimer = setTimeout(() => {
      const isOppCorrect = Math.random() > 0.3;
      if (isOppCorrect) {
        setOppScore(prev => prev + 100 + oppStreak * 20);
        setOppStreak(prev => prev + 1);
      } else {
        setOppStreak(0);
      }
    }, oppDelay);

    return () => clearTimeout(oppTimer);
  }, [currentQIndex, isAnswered, oppFrozen]);

  const handleTimeOut = () => {
    setIsAnswered(true);
    soundEngine.playIncorrect();
    if (!shieldActive) {
      setUserStreak(0);
    }
    setTimeout(nextQuestion, 2500);
  };

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setIsAnswered(true);
    setSelectedAnswer(index);

    const isCorrect = index === currentQ.correctAnswerIndex;
    const multiplier = doubleActive ? 2 : 1;

    if (isCorrect) {
      const bonus = Math.floor(timeLeft * 10) + userStreak * 25;
      const pts = (100 + bonus) * multiplier;
      setUserScore(prev => prev + pts);
      setUserStreak(prev => {
        const next = prev + 1;
        if (next >= 3) {
          soundEngine.playCombo();
          speechEngine.announceStreak(currentUser.username, next);
        } else {
          soundEngine.playCorrect();
        }
        return next;
      });
      confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } });
    } else {
      soundEngine.playIncorrect();
      if (!shieldActive) {
        setUserStreak(0);
      }
    }

    setDoubleActive(false);
    setShieldActive(false);

    setTimeout(nextQuestion, 2500);
  };

  const nextQuestion = () => {
    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setTimeLeft(15);
      setDisabledOptions([]);
      setShowHint(false);
    } else {
      setMatchEnded(true);
      const winner = userScore >= oppScore;
      if (winner) {
        soundEngine.playVictory();
        speechEngine.announceVictor(currentUser.username, userScore);
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
      }
      onFinishMatch(userScore, winner);
    }
  };

  // Powerup Activation Logic
  const activatePowerup = (type: PowerUpType) => {
    soundEngine.playPowerup();
    if (type === '5050') {
      const wrongIndices = currentQ.options
        .map((_, i) => i)
        .filter(i => i !== currentQ.correctAnswerIndex);
      const toRemove = wrongIndices.slice(0, 2);
      setDisabledOptions(toRemove);
      speechEngine.announcePowerup(currentUser.username, "50:50 Eliminator");
    } else if (type === 'freeze') {
      setOppFrozen(true);
      setTimeout(() => setOppFrozen(false), 5000);
      speechEngine.announcePowerup(currentUser.username, "Cyber Freeze");
    } else if (type === 'double') {
      setDoubleActive(true);
    } else if (type === 'extratime') {
      setTimeLeft(prev => prev + 10);
    } else if (type === 'shield') {
      setShieldActive(true);
    } else if (type === 'hint') {
      setShowHint(true);
    }
  };

  if (matchEnded) {
    const isWinner = userScore >= oppScore;
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4">
        <div className="w-full max-w-xl glass-panel rounded-3xl border border-cyan-500/40 p-8 text-center space-y-6 shadow-neon-cyan">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center shadow-neon-gold">
            <Award className="w-10 h-10 text-black" />
          </div>

          <div className="space-y-1">
            <h2 className="text-3xl font-display font-black text-white">
              {isWinner ? 'VICTORY ROYALE!' : 'MATCH COMPLETED'}
            </h2>
            <p className="text-sm text-cyan-300 font-semibold">
              Final Score: {userScore} Pts vs {oppScore} Pts
            </p>
          </div>

          {/* Stats Summary Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
              <div className="text-[10px] text-slate-400">TOTAL SCORE</div>
              <div className="text-lg font-black text-cyan-400">{userScore}</div>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
              <div className="text-[10px] text-slate-400">BEST STREAK</div>
              <div className="text-lg font-black text-amber-400">{userStreak} 🔥</div>
            </div>
            <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
              <div className="text-[10px] text-slate-400">XP EARNED</div>
              <div className="text-lg font-black text-purple-400">+{userScore / 2} XP</div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => {
                setMatchEnded(false);
                setCurrentQIndex(0);
                setUserScore(0);
                setOppScore(0);
                setTimeLeft(15);
              }}
              className="flex-1 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> REMATCH
            </button>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-extrabold text-xs text-black shadow-neon-cyan cursor-pointer"
            >
              RETURN TO DASHBOARD
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Live Match Leaderboard HUD Header */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
        
        {/* User HUD */}
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl overflow-hidden border-2 ${currentUser.activeFrame || 'border-cyan-400'}`}>
            <img src={currentUser.avatar} alt={currentUser.username} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              {currentUser.username}
              {doubleActive && <span className="bg-amber-500 text-black text-[9px] font-black px-1 rounded">2X</span>}
              {shieldActive && <span className="bg-cyan-500 text-black text-[9px] font-black px-1 rounded">SHIELD</span>}
            </div>
            <div className="text-sm font-black text-cyan-400">{userScore} PTS • {userStreak}🔥</div>
          </div>
        </div>

        {/* Center Countdown Ring */}
        <div className="flex flex-col items-center">
          <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-black text-base shadow-sm ${
            timeLeft <= 5 ? 'border-red-500 text-red-400 animate-ping' : 'border-cyan-400 text-cyan-300 bg-slate-950'
          }`}>
            {timeLeft}
          </div>
          <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Q {currentQIndex + 1}/{questions.length}</span>
        </div>

        {/* Opponent HUD */}
        <div className="flex items-center gap-3 text-right">
          <div>
            <div className="text-xs font-bold text-white flex items-center justify-end gap-1.5">
              {oppFrozen && <span className="bg-blue-500 text-black text-[9px] font-black px-1 rounded">FROZEN</span>}
              {mainOpponent.name}
            </div>
            <div className="text-sm font-black text-pink-400">{oppScore} PTS • {oppStreak}🔥</div>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-pink-500">
            <img src={mainOpponent.avatar} alt="Opponent" className="w-full h-full object-cover" />
          </div>
        </div>

      </div>

      {/* Main Question Box */}
      <div className="glass-card p-6 lg:p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl relative">
        
        <div className="flex items-center justify-between text-xs">
          <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 font-bold">
            {currentQ.category} • {currentQ.difficulty.toUpperCase()}
          </span>
          {currentQ.source && (
            <span className="text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" /> {currentQ.source}
            </span>
          )}
        </div>

        {/* Question Text */}
        <h2 className="text-lg lg:text-2xl font-display font-extrabold text-white leading-relaxed">
          {currentQ.questionText}
        </h2>

        {/* Code Snippet Box (if available) */}
        {currentQ.codeSnippet && (
          <div className="bg-[#0b0e17] p-4 rounded-2xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 text-[10px] text-slate-500">
              <span className="flex items-center gap-1"><Terminal className="w-3.5 h-3.5" /> TypeScript Snippet</span>
              <span>UTF-8</span>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap">{currentQ.codeSnippet}</pre>
          </div>
        )}

        {/* Hint Box (if powerup activated) */}
        {showHint && (
          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>AI Hint: The answer involves fundamental state persistence or first-principle laws.</span>
          </div>
        )}

        {/* Options List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {currentQ.options.map((opt, idx) => {
            const isDisabled = disabledOptions.includes(idx);
            let btnStyle = "bg-slate-900/80 border-slate-800 text-slate-200 hover:border-cyan-400 hover:bg-slate-800";

            if (isAnswered) {
              if (idx === currentQ.correctAnswerIndex) {
                btnStyle = "bg-emerald-950/80 border-emerald-400 text-emerald-300 font-bold shadow-neon-cyan";
              } else if (selectedAnswer === idx) {
                btnStyle = "bg-red-950/80 border-red-500 text-red-300";
              } else {
                btnStyle = "bg-slate-950/40 border-slate-900 text-slate-600 opacity-50";
              }
            } else if (isDisabled) {
              btnStyle = "bg-slate-950/20 border-slate-900 text-slate-700 opacity-30 cursor-not-allowed";
            }

            return (
              <button
                key={idx}
                disabled={isAnswered || isDisabled}
                onClick={() => handleAnswerSelect(idx)}
                className={`w-full p-4 rounded-2xl border text-left text-sm font-semibold transition-all flex items-start gap-3 cursor-pointer ${btnStyle}`}
              >
                <span className="w-6 h-6 rounded-lg bg-slate-800 text-cyan-400 text-xs font-black flex items-center justify-center flex-shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation Footer after Answer */}
        {isAnswered && (
          <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-800/50 text-xs text-slate-300 space-y-1 animate-fade-in">
            <span className="font-bold text-cyan-400">Explanation:</span>
            <p>{currentQ.explanation}</p>
          </div>
        )}

      </div>

      {/* Power-Ups Control Deck */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-2 overflow-x-auto">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:block">
          TACTICAL POWER-UPS:
        </div>

        <div className="flex items-center gap-2">
          {MOCK_POWERUPS.map(pw => (
            <button
              key={pw.type}
              onClick={() => activatePowerup(pw.type)}
              disabled={isAnswered}
              title={`${pw.name}: ${pw.description}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400 text-xs font-bold text-slate-200 hover:text-cyan-300 transition-all disabled:opacity-40 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline">{pw.name}</span>
              <span className="text-[10px] bg-slate-800 px-1 rounded text-cyan-400 font-black">x{pw.count}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
