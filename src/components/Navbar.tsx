import React, { useState } from 'react';
import { 
  Trophy, 
  Zap, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  ShieldCheck, 
  Wallet, 
  Coins, 
  Award, 
  Sparkles, 
  UserCheck,
  Bell,
  ChevronDown
} from 'lucide-react';
import { User, UserRole } from '../types/quiz';
import { soundEngine } from '../services/soundEngine';
import { speechEngine } from '../services/speechEngine';

interface NavbarProps {
  currentUser: User;
  onSwitchRole: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onSwitchRole,
  activeTab,
  setActiveTab
}) => {
  const [isSoundMuted, setIsSoundMuted] = useState(soundEngine.isMuted());
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(speechEngine.isEnabled());
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleSound = () => {
    const next = !isSoundMuted;
    soundEngine.setMuted(next);
    setIsSoundMuted(next);
  };

  const toggleSpeech = () => {
    const next = !isSpeechEnabled;
    speechEngine.setEnabled(next);
    setIsSpeechEnabled(next);
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 p-0.5 shadow-neon-cyan group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#0a0d14] rounded-[10px] flex items-center justify-center">
              <Zap className="w-6 h-6 text-cyan-400 fill-cyan-400/20" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-xl tracking-tight text-white">QUIZBATTLE</span>
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 px-1.5 py-0.5 rounded text-[10px] font-black text-black tracking-widest uppercase">AI</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">REAL-TIME ESPORTS PLATFORM</p>
          </div>
        </div>

        {/* Center Nav Items */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80">
          {[
            { id: 'home', label: 'Dashboard', icon: Trophy },
            { id: 'tournament', label: 'Tournaments', icon: Award },
            { id: 'ai-studio', label: 'AI Quiz Studio', icon: Sparkles },
            { id: 'arvr', label: '3D VR Arena', icon: Zap },
            { id: 'coach', label: 'AI Coach', icon: UserCheck },
            { id: 'vault', label: 'Web3 Rewards', icon: Wallet },
          ].map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playTick();
                  setActiveTab(item.id);
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Section: User & Audio Controls */}
        <div className="flex items-center gap-3">
          
          {/* Sound & Voice Controls */}
          <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={toggleSound}
              title={isSoundMuted ? "Unmute SFX" : "Mute SFX"}
              className="p-1.5 text-slate-400 hover:text-cyan-400 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {isSoundMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>
            <button
              onClick={toggleSpeech}
              title={isSpeechEnabled ? "Disable AI Voice Host" : "Enable AI Voice Host"}
              className="p-1.5 text-slate-400 hover:text-purple-400 rounded-lg hover:bg-slate-800 transition-colors"
            >
              {isSpeechEnabled ? <Mic className="w-4 h-4 text-purple-400" /> : <MicOff className="w-4 h-4 text-slate-500" />}
            </button>
          </div>

          {/* User Coins & Level */}
          <div className="hidden sm:flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl">
            <Coins className="w-4 h-4 text-amber-400 fill-amber-400/30" />
            <span className="text-xs font-bold text-amber-300">{currentUser.coins.toLocaleString()}</span>
          </div>

          {/* Role Switcher & User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center gap-2.5 p-1 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-colors"
            >
              <div className={`relative w-8 h-8 rounded-lg overflow-hidden border-2 ${currentUser.activeFrame || 'border-cyan-400'}`}>
                <img src={currentUser.avatar} alt={currentUser.username} className="w-full h-full object-cover" />
              </div>
              <div className="text-left hidden lg:block pr-1">
                <div className="text-xs font-bold text-slate-200 flex items-center gap-1">
                  {currentUser.username}
                  <span className="bg-cyan-950 text-cyan-400 text-[9px] uppercase px-1 rounded font-black border border-cyan-800/50">
                    {currentUser.role}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 font-semibold">
                  Lv.{currentUser.level} • {currentUser.rankTitle}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Role Menu Dropdown */}
            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-56 glass-panel rounded-2xl p-2 border border-slate-700 shadow-2xl z-50">
                <div className="px-3 py-2 border-b border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Switch Active Role Portal
                </div>
                {[
                  { role: 'player' as UserRole, label: 'Player Portal', icon: Trophy, color: 'text-cyan-400' },
                  { role: 'organizer' as UserRole, label: 'Organizer Portal', icon: Award, color: 'text-amber-400' },
                  { role: 'admin' as UserRole, label: 'Admin Console', icon: ShieldCheck, color: 'text-purple-400' },
                  { role: 'guest' as UserRole, label: 'Guest Mode', icon: UserCheck, color: 'text-slate-400' },
                ].map(r => (
                  <button
                    key={r.role}
                    onClick={() => {
                      onSwitchRole(r.role);
                      setShowRoleDropdown(false);
                      if (r.role === 'admin') setActiveTab('admin');
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium hover:bg-slate-800 transition-colors ${
                      currentUser.role === r.role ? 'bg-slate-800/80 text-white font-bold' : 'text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <r.icon className={`w-4 h-4 ${r.color}`} />
                      {r.label}
                    </div>
                    {currentUser.role === r.role && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>}
                  </button>
                ))}

                <div className="mt-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      setActiveTab('spectate');
                      setShowRoleDropdown(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-cyan-400 hover:bg-slate-800/80 rounded-xl"
                  >
                    📺 Watch Live Esports Stream
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
