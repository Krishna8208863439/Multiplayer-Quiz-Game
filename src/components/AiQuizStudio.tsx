import React, { useState } from 'react';
import { Sparkles, FileText, Youtube, Code, Bot, Play, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { Question, Difficulty } from '../types/quiz';
import { AiQuizGenerator } from '../services/aiGenerator';
import { soundEngine } from '../services/soundEngine';

interface AiQuizStudioProps {
  onStartQuiz: (questions: Question[]) => void;
}

export const AiQuizStudio: React.FC<AiQuizStudioProps> = ({ onStartQuiz }) => {
  const [sourceType, setSourceType] = useState<'topic' | 'pdf' | 'notes' | 'youtube'>('topic');
  const [sourceInput, setSourceInput] = useState('');
  const [category, setCategory] = useState('Artificial Intelligence');
  const [difficulty, setDifficulty] = useState<Difficulty>('hard');
  const [count, setCount] = useState(5);

  const [generating, setGenerating] = useState(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[] | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceInput.trim()) return;

    setGenerating(true);
    soundEngine.playPowerup();

    try {
      const qList = await AiQuizGenerator.generateQuiz({
        sourceType,
        sourceInput,
        count,
        difficulty,
        category
      });

      setGeneratedQuestions(qList);
      soundEngine.playVictory();
    } catch (err) {
      console.error(err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-black uppercase">
          <Sparkles className="w-4 h-4 text-cyan-400" /> MULTI-MODAL AI QUIZ GENERATOR
        </div>
        <h1 className="text-3xl lg:text-4xl font-display font-black text-white">AI QUIZ STUDIO</h1>
        <p className="text-xs lg:text-sm text-slate-300 max-w-xl mx-auto">
          Convert any topic, lecture notes, PDF document, or YouTube URL into instant competitive quiz questions with auto-generated explanations.
        </p>
      </div>

      {/* Generator Input Form */}
      <div className="glass-panel p-6 lg:p-8 rounded-3xl border border-cyan-500/30 space-y-6 shadow-neon-cyan">
        
        {/* Source Type Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { type: 'topic' as const, label: 'Topic Prompt', icon: Sparkles, color: 'text-cyan-400' },
            { type: 'pdf' as const, label: 'PDF Document', icon: FileText, color: 'text-purple-400' },
            { type: 'notes' as const, label: 'Text Notes', icon: Code, color: 'text-emerald-400' },
            { type: 'youtube' as const, label: 'YouTube Video', icon: Youtube, color: 'text-red-400' },
          ].map(item => (
            <button
              key={item.type}
              onClick={() => {
                soundEngine.playTick();
                setSourceType(item.type);
              }}
              className={`p-4 rounded-2xl border text-center transition-all cursor-pointer space-y-2 ${
                sourceType === item.type 
                  ? 'bg-slate-800 border-cyan-400 shadow-neon-cyan' 
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <item.icon className={`w-6 h-6 mx-auto ${item.color}`} />
              <div className="text-xs font-bold text-white">{item.label}</div>
            </button>
          ))}
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          
          {/* Main Input Text Area */}
          <div>
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>
                {sourceType === 'topic' && 'ENTER TOPIC OR SUBJECT PROMPT'}
                {sourceType === 'pdf' && 'PASTE PDF EXTRACTED TEXT OR DOCUMENT OCR'}
                {sourceType === 'notes' && 'PASTE LECTURE NOTES & STUDY MATERIAL'}
                {sourceType === 'youtube' && 'PASTE YOUTUBE VIDEO URL OR TRANSCRIPT'}
              </span>
              <span className="text-cyan-400 text-[10px] font-semibold">Gemini / GPT-4o Powered</span>
            </label>
            
            <textarea
              required
              rows={4}
              placeholder={
                sourceType === 'topic' ? 'e.g. React 19 Concurrent Rendering and Server Actions...' :
                sourceType === 'youtube' ? 'e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ' :
                'Paste document text content here...'
              }
              value={sourceInput}
              onChange={e => setSourceInput(e.target.value)}
              className="w-full mt-2 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-cyan-400 outline-none transition-colors"
            />
          </div>

          {/* Configuration Parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300">Category Tag</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full mt-1.5 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none"
              >
                <option>Artificial Intelligence</option>
                <option>Technology & Code</option>
                <option>Science & Physics</option>
                <option>World History</option>
                <option>Mathematics</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">AI Difficulty Level</label>
              <select
                value={difficulty}
                onChange={e => setDifficulty(e.target.value as Difficulty)}
                className="w-full mt-1.5 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none"
              >
                <option value="easy">Easy (Novice)</option>
                <option value="medium">Medium (Standard)</option>
                <option value="hard">Hard (Advanced)</option>
                <option value="expert">Expert (Grandmaster)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">Question Count</label>
              <select
                value={count}
                onChange={e => setCount(parseInt(e.target.value))}
                className="w-full mt-1.5 p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none"
              >
                <option value={3}>3 Questions (Express)</option>
                <option value={5}>5 Questions (Standard)</option>
                <option value={10}>10 Questions (Challenge)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={generating}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 font-extrabold text-sm text-black shadow-neon-cyan hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {generating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-black" />
                SYNTHESIZING QUESTIONS VIA AI ENGINE...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 fill-black" />
                GENERATE AI QUIZ NOW
              </>
            )}
          </button>

        </form>

      </div>

      {/* Generated Quiz Preview Deck */}
      {generatedQuestions && (
        <div className="glass-card p-6 rounded-3xl border border-emerald-500/40 space-y-6 animate-fade-in shadow-neon-cyan">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-lg">AI GENERATED QUIZ PREVIEW</h3>
            </div>
            <span className="text-xs text-emerald-300 font-bold bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800">
              {generatedQuestions.length} Questions Ready
            </span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
            {generatedQuestions.map((q, idx) => (
              <div key={q.id} className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-cyan-400">Question {idx + 1}</span>
                  <span className="text-slate-400">{q.category}</span>
                </div>
                <p className="text-sm font-semibold text-white">{q.questionText}</p>
                <div className="text-xs text-slate-400 font-semibold pt-1 border-t border-slate-800">
                  Correct Answer Option: <span className="text-emerald-400 font-bold">{q.options[q.correctAnswerIndex]}</span>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onStartQuiz(generatedQuestions)}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-500 font-extrabold text-sm text-black shadow-neon-cyan hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-black" />
            LAUNCH QUIZ BATTLE WITH THIS DATASET
          </button>
        </div>
      )}

    </div>
  );
};
