import React, { useState } from 'react';
import { ShieldAlert, Users, Database, Cpu, Activity, AlertTriangle, CheckCircle, Ban } from 'lucide-react';
import { antiCheatEngine } from '../services/antiCheatEngine';
import { MOCK_QUESTIONS } from '../services/mockData';
import { Question } from '../types/quiz';
import { soundEngine } from '../services/soundEngine';

export const AdminConsole: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'anticheat' | 'questions' | 'users' | 'ai'>('anticheat');
  const [logs, setLogs] = useState(antiCheatEngine.getLogs());
  const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONS);

  const handleClearLogs = () => {
    soundEngine.playPowerup();
    antiCheatEngine.clearLogs();
    setLogs([]);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-purple-500/40 shadow-neon-purple flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-950 border border-purple-800 text-purple-400 text-xs font-black uppercase">
              SYSTEM OVERLORD CONTROL
            </span>
          </div>
          <h1 className="text-3xl font-display font-black text-white mt-1">ADMINISTRATOR CONSOLE</h1>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800">
          {[
            { id: 'anticheat' as const, label: 'Anti-Cheat Monitor', icon: ShieldAlert },
            { id: 'questions' as const, label: 'Question Bank', icon: Database },
            { id: 'users' as const, label: 'User Control', icon: Users },
            { id: 'ai' as const, label: 'AI Telemetry', icon: Cpu },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playTick();
                setActiveTab(item.id);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === item.id 
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <item.icon className="w-4 h-4" /> {item.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'anticheat' && (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-400" /> REAL-TIME ANTI-CHEAT AUDIT LOGS
            </h3>
            <button
              onClick={handleClearLogs}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-400 hover:text-white"
            >
              Clear Flagged Logs
            </button>
          </div>

          <div className="space-y-3">
            {logs.map(log => (
              <div key={log.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-900 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${
                    log.severity === 'critical' ? 'bg-red-950 text-red-400 border border-red-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                  }`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      {log.userName} ({log.userId})
                      <span className="text-[10px] text-slate-400 font-mono">[{log.type.toUpperCase()}]</span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      Confidence Score: <span className="text-red-400 font-bold">{log.confidenceScore}%</span> • {log.timestamp}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded bg-slate-900 text-cyan-300 font-black text-xs border border-slate-800">
                    {log.actionTaken}
                  </span>
                  <button className="p-2 rounded-xl bg-red-950/80 border border-red-800 text-red-400 hover:bg-red-900 transition-colors" title="Ban User Account">
                    <Ban className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'questions' && (
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Database className="w-5 h-5 text-cyan-400" /> QUESTION BANK MODERATION
            </h3>
            <span className="text-xs text-slate-400">{questions.length} Active Questions</span>
          </div>

          <div className="space-y-3">
            {questions.map(q => (
              <div key={q.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-900 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-cyan-400">{q.category}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 font-mono text-[10px]">{q.difficulty.toUpperCase()}</span>
                </div>
                <p className="text-xs font-semibold text-white">{q.questionText}</p>
                <div className="text-[11px] text-emerald-400 font-bold pt-1 border-t border-slate-900">
                  Correct Answer: {q.options[q.correctAnswerIndex]}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
