import React, { useRef, useEffect, useState } from 'react';
import { Zap, Eye, RotateCcw, Volume2, Sparkles, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../services/soundEngine';
import { speechEngine } from '../services/speechEngine';

export const ArVrQuizArena: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [vrMode, setVrMode] = useState(false);
  const [activePedestal, setActivePedestal] = useState<number | null>(null);

  useEffect(() => {
    speechEngine.speak("3D Holographic Quiz Arena Online. Step onto the stage!");

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background grid lines
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw Center Hologram Core
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2 - 20;
      angle += 0.02;

      ctx.save();
      ctx.translate(centerX, centerY);

      // Outer Hologram Rings
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, 60, 160, 50, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(0, 240, 255, 0.8)';
      ctx.beginPath();
      ctx.ellipse(0, 60, 140 + Math.sin(angle) * 10, 40 + Math.sin(angle) * 5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Draw 4 Answer Pedestals in 3D perspective
      const pedestalRadius = 130;
      for (let i = 0; i < 4; i++) {
        const pAngle = angle + (i * Math.PI) / 2;
        const px = Math.cos(pAngle) * pedestalRadius;
        const py = Math.sin(pAngle) * 40 + 60;
        const scale = 0.8 + (py / 200);

        ctx.fillStyle = activePedestal === i ? 'rgba(0, 240, 255, 0.9)' : 'rgba(18, 24, 38, 0.9)';
        ctx.strokeStyle = activePedestal === i ? '#00f0ff' : '#a855f7';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.ellipse(px, py, 25 * scale, 12 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Pedestal Light Beams
        const grad = ctx.createLinearGradient(px, py, px, py - 80 * scale);
        grad.addColorStop(0, activePedestal === i ? 'rgba(0, 240, 255, 0.5)' : 'rgba(168, 85, 247, 0.3)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(px - 15 * scale, py - 80 * scale, 30 * scale, 80 * scale);

        // Option Text Label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Space Grotesk';
        ctx.textAlign = 'center';
        ctx.fillText(String.fromCharCode(65 + i), px, py + 4);
      }

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [activePedestal]);

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-purple-500/40 flex flex-wrap items-center justify-between gap-4 shadow-neon-purple">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-950 border border-purple-800 text-purple-400 text-xs font-black uppercase">
              NEXT-GEN 3D HOLOGRAM ARENA
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-display font-black text-white mt-1">AR / VR QUIZ STAGE</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              soundEngine.playPowerup();
              setVrMode(!vrMode);
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
              vrMode 
                ? 'bg-cyan-500 text-black shadow-neon-cyan' 
                : 'bg-slate-900 border border-slate-700 text-slate-200 hover:border-cyan-400'
            }`}
          >
            <Eye className="w-4 h-4" /> {vrMode ? 'DISABLE VR HEADSET VIEW' : 'ENABLE VR STEREO VIEW'}
          </button>
        </div>
      </div>

      {/* 3D Holographic Stage Canvas Container */}
      <div className={`relative glass-card rounded-3xl border border-slate-800 p-4 text-center overflow-hidden ${
        vrMode ? 'grid grid-cols-2 gap-2 bg-black' : ''
      }`}>
        <canvas
          ref={canvasRef}
          width={700}
          height={380}
          className="w-full h-[380px] rounded-2xl bg-[#080b12] cursor-pointer"
        />

        {vrMode && (
          <canvas
            width={700}
            height={380}
            className="w-full h-[380px] rounded-2xl bg-[#080b12] opacity-90 filter hue-rotate-15"
          />
        )}

        {/* Floating Holographic Question Card */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-11/12 max-w-lg glass-panel p-4 rounded-2xl border border-cyan-400/50 shadow-neon-cyan">
          <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">HOLOGRAM QUESTION #1</span>
          <h3 className="font-bold text-white text-sm mt-1">
            Which quantum phenomenon enables particles to pass through potential barrier thresholds?
          </h3>
        </div>

        {/* Spatial Pedestals Control Bar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
          {[0, 1, 2, 3].map(idx => (
            <button
              key={idx}
              onClick={() => {
                soundEngine.playCorrect();
                setActivePedestal(idx);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activePedestal === idx 
                  ? 'bg-cyan-400 text-black shadow-neon-cyan scale-110 font-black' 
                  : 'bg-slate-900/90 border border-slate-700 text-slate-300 hover:border-purple-400'
              }`}
            >
              Pedestal {String.fromCharCode(65 + idx)}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
