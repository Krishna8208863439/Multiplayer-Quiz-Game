import React, { useState, useEffect } from 'react';
import { Radio, MessageSquare, Send, ThumbsUp, Flame, Heart, Sparkles, Users } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';

export const LiveStreamSpectator: React.FC = () => {
  const [messages, setMessages] = useState([
    { user: 'EsportsFan_99', text: 'ApexQuizzer has an insane 7 streak right now!' },
    { user: 'CyberCoach', text: 'That 50:50 powerup timing was absolute perfection!' },
    { user: 'GamerGirl_X', text: 'Who do you guys think takes the $10,000 final match?' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [floatingEmojis, setFloatingEmojis] = useState<{ id: number; symbol: string; left: number }[]>([]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, { user: 'You (Spectator)', text: chatInput }]);
    setChatInput('');
  };

  const triggerEmojiReaction = (symbol: string) => {
    soundEngine.playTick();
    const newEmoji = {
      id: Date.now() + Math.random(),
      symbol,
      left: Math.floor(Math.random() * 80) + 10
    };
    setFloatingEmojis(prev => [...prev, newEmoji]);
    setTimeout(() => {
      setFloatingEmojis(prev => prev.filter(e => e.id !== newEmoji.id));
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Stream Player & Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Live Stream Stage */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative aspect-video rounded-3xl overflow-hidden glass-panel border border-cyan-500/40 shadow-neon-cyan flex flex-col justify-between p-6">
            
            {/* Ambient Background Video Simulation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-950/80 via-slate-950 to-purple-950/80 -z-10"></div>
            
            {/* Top Stream Overlay */}
            <div className="flex justify-between items-center z-10">
              <span className="px-3 py-1 rounded-full bg-red-600 text-white font-black text-xs uppercase flex items-center gap-1.5 animate-pulse shadow-md">
                <Radio className="w-3.5 h-3.5" /> LIVE STREAM • 4,820 VIEWERS
              </span>
              <span className="text-xs font-bold text-amber-300 bg-slate-900/90 px-3 py-1 rounded-xl border border-slate-800">
                GLOBAL FINALS MATCH
              </span>
            </div>

            {/* Center Live Battle Scoreboard Overlay */}
            <div className="z-10 text-center space-y-4">
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl border-2 border-cyan-400 overflow-hidden shadow-neon-cyan mb-1">
                    <img src="https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150" alt="P1" className="w-full h-full object-cover" />
                  </div>
                  <div className="font-bold text-white text-sm">ApexQuizzer</div>
                  <div className="text-xl font-black text-cyan-400">1,450 PTS</div>
                </div>

                <div className="font-display font-black text-2xl text-slate-500">VS</div>

                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl border-2 border-pink-400 overflow-hidden shadow-neon-pink mb-1">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" alt="P2" className="w-full h-full object-cover" />
                  </div>
                  <div className="font-bold text-white text-sm">NeuroByte</div>
                  <div className="text-xl font-black text-pink-400">1,200 PTS</div>
                </div>
              </div>

              <div className="max-w-md mx-auto p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-cyan-300">
                AI Host Commentary: "ApexQuizzer locks in answer B in 0.8 seconds! Double Points Active!"
              </div>
            </div>

            {/* Bottom Stream Controls & Floating Emojis */}
            <div className="z-10 flex items-center justify-between pt-2 border-t border-slate-800/80">
              <div className="flex items-center gap-2">
                {['🔥', '👑', '😱', '🚀', '🧠'].map((emoji, idx) => (
                  <button
                    key={idx}
                    onClick={() => triggerEmojiReaction(emoji)}
                    className="p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-sm hover:scale-125 transition-transform cursor-pointer"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-slate-400 font-bold">1080p60 FPS • WebRTC Low-Latency Stream</span>
            </div>

            {/* Floating Emojis Animation Container */}
            {floatingEmojis.map(e => (
              <div
                key={e.id}
                style={{ left: `${e.left}%` }}
                className="absolute bottom-16 text-3xl animate-float pointer-events-none transition-all duration-1000 z-20"
              >
                {e.symbol}
              </div>
            ))}

          </div>
        </div>

        {/* Right Live Chat Room */}
        <div className="lg:col-span-4 glass-card p-4 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between h-[420px]">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="font-bold text-white text-xs flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" /> LIVE SPECTATOR CHAT
            </h3>
            <span className="text-[10px] text-slate-400 font-bold">Slowmode: 2s</span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1 flex-1">
            {messages.map((m, idx) => (
              <div key={idx} className="text-xs space-y-0.5">
                <span className="font-bold text-cyan-400">{m.user}: </span>
                <span className="text-slate-300">{m.text}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendChat} className="flex gap-2 pt-2 border-t border-slate-800">
            <input
              type="text"
              placeholder="Send chat message..."
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white outline-none focus:border-cyan-400"
            />
            <button type="submit" className="p-2 rounded-xl bg-cyan-500 text-black font-bold">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
