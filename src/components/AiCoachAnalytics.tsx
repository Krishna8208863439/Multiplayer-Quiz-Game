import React from 'react';
import { UserCheck, Brain, TrendingUp, Zap, Target, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';
import { MOCK_AI_COACH } from '../services/mockData';

export const AiCoachAnalytics: React.FC = () => {
  const coach = MOCK_AI_COACH;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="glass-panel p-6 lg:p-8 rounded-3xl border border-cyan-500/40 shadow-neon-cyan flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-black uppercase">
            <UserCheck className="w-4 h-4 text-cyan-400" /> REAL-TIME AI DIAGNOSTIC ENGINE
          </div>
          <h1 className="text-3xl font-display font-black text-white">PERSONALIZED AI COACH</h1>
          <p className="text-xs text-slate-300">Continuous accuracy, response time, and topic weakness analysis.</p>
        </div>

        <div className="flex items-center gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className="text-center">
            <div className="text-[10px] text-slate-400 font-bold uppercase">MASTERY RATING</div>
            <div className="text-3xl font-black text-cyan-400">{coach.overallScore} / 100</div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-slate-400 flex items-center justify-between">
            <span>ACCURACY RATE</span>
            <Target className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{coach.accuracyRate}%</div>
          <p className="text-[10px] text-slate-500">+4.2% increase over last 10 duels</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-slate-400 flex items-center justify-between">
            <span>AVG RESPONSE TIME</span>
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-cyan-400">{coach.avgTimePerQuestionSec}s</div>
          <p className="text-[10px] text-slate-500">Faster than 88% of global contenders</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="text-xs font-bold text-slate-400 flex items-center justify-between">
            <span>PRIMARY STRENGTH</span>
            <Brain className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-lg font-black text-purple-300 truncate">{coach.strongCategories[0]}</div>
          <p className="text-[10px] text-slate-500">Peak accuracy: 92%</p>
        </div>
      </div>

      {/* Radar Skill Breakdown & Study Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Category Skill Progress */}
        <div className="lg:col-span-6 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Brain className="w-5 h-5 text-cyan-400" /> CATEGORY PROFICIENCY RADAR
          </h3>

          <div className="space-y-3">
            {coach.skillRadar.map(item => (
              <div key={item.category} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <span>{item.category}</span>
                  <span className="text-cyan-400 font-bold">{item.rating}%</span>
                </div>
                <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-900">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.rating >= 85 ? 'bg-gradient-to-r from-cyan-400 to-emerald-400' :
                      item.rating >= 70 ? 'bg-gradient-to-r from-purple-400 to-blue-400' :
                      'bg-gradient-to-r from-amber-400 to-red-400'
                    }`}
                    style={{ width: `${item.rating}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Personalized Study Plan */}
        <div className="lg:col-span-6 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400" /> RECOMMENDED AI IMPROVEMENT PLAN
          </h3>

          <div className="space-y-3">
            {coach.studyPlan.map((plan, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-white">{plan.topic}</span>
                  <span className="px-2 py-0.5 rounded bg-amber-950 text-amber-300 text-[10px] font-black border border-amber-800">
                    Target: {plan.targetScore}%
                  </span>
                </div>
                <p className="text-xs text-slate-400">{plan.action}</p>
                <button className="w-full mt-1 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold hover:bg-cyan-500/30 transition-colors">
                  START PRACTICE MODULE
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
