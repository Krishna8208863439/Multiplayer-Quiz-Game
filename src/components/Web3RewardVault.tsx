import React, { useState } from 'react';
import { Wallet, Sparkles, Award, Coins, CheckCircle, ShieldCheck, ExternalLink } from 'lucide-react';
import { User, Web3Badge } from '../types/quiz';
import { MOCK_WEB3_BADGES } from '../services/mockData';
import { soundEngine } from '../services/soundEngine';
import confetti from 'canvas-confetti';

interface Web3RewardVaultProps {
  currentUser: User;
}

export const Web3RewardVault: React.FC<Web3RewardVaultProps> = ({ currentUser }) => {
  const [badges, setBadges] = useState<Web3Badge[]>(MOCK_WEB3_BADGES);
  const [walletConnected, setWalletConnected] = useState(currentUser.walletConnected);
  const [mintingId, setMintingId] = useState<string | null>(null);

  const handleConnectWallet = () => {
    soundEngine.playPowerup();
    setWalletConnected(true);
    confetti({ particleCount: 50, spread: 60 });
  };

  const handleMintNft = (id: string) => {
    setMintingId(id);
    soundEngine.playPowerup();
    setTimeout(() => {
      setBadges(prev => prev.map(b => b.id === id ? {
        ...b,
        mintable: false,
        txHash: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`,
        mintedDate: new Date().toISOString().split('T')[0]
      } : b));
      setMintingId(null);
      soundEngine.playVictory();
      confetti({ particleCount: 90, spread: 70 });
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div className="glass-panel p-6 lg:p-8 rounded-3xl border border-cyan-500/40 shadow-neon-cyan flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-black uppercase">
            <Wallet className="w-4 h-4 text-purple-400" /> BLOCKCHAIN TOURNAMENT VAULT
          </div>
          <h1 className="text-3xl font-display font-black text-white">WEB3 & NFT REWARDS</h1>
          <p className="text-xs text-slate-300">Mint verifiable proof-of-victory badges on Ethereum & Solana testnets.</p>
        </div>

        <div>
          {walletConnected ? (
            <div className="flex items-center gap-2 bg-emerald-950 border border-emerald-500/50 px-4 py-2.5 rounded-2xl">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <div className="text-xs font-bold text-emerald-300">
                0x71C...49A2 (Connected)
              </div>
            </div>
          ) : (
            <button
              onClick={handleConnectWallet}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 font-extrabold text-xs text-white shadow-neon-purple hover:scale-105 transition-all cursor-pointer"
            >
              <Wallet className="w-4 h-4" /> CONNECT WEB3 WALLET
            </button>
          )}
        </div>
      </div>

      {/* NFT Badges Grid */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-lg flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> ACHIEVEMENT NFT BADGE VAULT
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {badges.map(b => (
            <div key={b.id} className="glass-card p-5 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-700">
                  <img src={b.imageUrl} alt={b.name} className="w-full h-full object-cover" />
                  <span className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                    b.rarity === 'Legendary' ? 'bg-amber-500 text-black shadow-neon-gold' :
                    b.rarity === 'Epic' ? 'bg-purple-500 text-white' : 'bg-cyan-500 text-black'
                  }`}>
                    {b.rarity}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-base text-white">{b.name}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{b.description}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                {b.mintable ? (
                  <button
                    onClick={() => handleMintNft(b.id)}
                    disabled={!walletConnected || mintingId === b.id}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 font-extrabold text-xs text-black shadow-neon-cyan hover:scale-105 transition-all cursor-pointer disabled:opacity-40"
                  >
                    {mintingId === b.id ? 'MINTING ON-CHAIN...' : walletConnected ? 'MINT NFT BADGE' : 'CONNECT WALLET TO MINT'}
                  </button>
                ) : (
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-bold">
                    <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Minted</span>
                    <span className="text-slate-400 font-mono text-[10px]">{b.txHash}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
