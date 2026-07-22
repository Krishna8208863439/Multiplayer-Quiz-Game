export type UserRole = 'guest' | 'player' | 'organizer' | 'admin';

export type GameMode = 
  | '1v1' 
  | 'team' 
  | 'battleroyale' 
  | 'practice' 
  | 'custom' 
  | 'tournament' 
  | 'arvr';

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export interface User {
  id: string;
  username: string;
  avatar: string;
  role: UserRole;
  level: number;
  xp: number;
  nextLevelXp: number;
  rating: number; // ELO / MMR
  rankTitle: string;
  winRate: number;
  gamesPlayed: number;
  victories: number;
  currentStreak: number;
  bestStreak: number;
  coins: number;
  activeFrame?: string;
  walletConnected: boolean;
  walletAddress?: string;
}

export interface Question {
  id: string;
  category: string;
  difficulty: Difficulty;
  questionText: string;
  codeSnippet?: string;
  imageUrl?: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  topic: string;
  source?: 'AI Prompt' | 'PDF OCR' | 'YouTube Transcript' | 'Standard Bank';
}

export type PowerUpType = '5050' | 'freeze' | 'double' | 'extratime' | 'shield' | 'hint';

export interface PowerUp {
  type: PowerUpType;
  name: string;
  icon: string;
  description: string;
  count: number;
  costCoins: number;
}

export interface MatchPlayer {
  id: string;
  name: string;
  avatar: string;
  score: number;
  streak: number;
  isBot: boolean;
  isHost?: boolean;
  powerUpActive?: PowerUpType | null;
  frozenSeconds?: number;
  selectedAnswerIndex?: number | null;
  status: 'alive' | 'eliminated' | 'winner';
  reaction?: string;
}

export interface TournamentMatch {
  id: string;
  round: number; // 1 = Round of 16, 2 = Quarter, 3 = Semi, 4 = Final
  player1: MatchPlayer;
  player2: MatchPlayer;
  winnerId?: string;
  status: 'scheduled' | 'live' | 'completed';
  score1?: number;
  score2?: number;
}

export interface Tournament {
  id: string;
  title: string;
  category: string;
  prizePool: string;
  prizeCoins: number;
  participantsCount: number;
  maxParticipants: number;
  startTime: string;
  format: 'Knockout Bracket' | 'Round Robin League';
  status: 'Upcoming' | 'Live' | 'Completed';
  bracketMatches: TournamentMatch[];
  bannerUrl: string;
}

export interface AiCoachInsight {
  overallScore: number;
  accuracyRate: number;
  avgTimePerQuestionSec: number;
  strongCategories: string[];
  weakCategories: string[];
  studyPlan: {
    topic: string;
    action: string;
    targetScore: number;
  }[];
  skillRadar: {
    category: string;
    rating: number;
  }[];
}

export interface AntiCheatLog {
  id: string;
  userId: string;
  userName: string;
  type: 'tab_switch' | 'suspicious_speed' | 'macro_pattern' | 'network_anomaly';
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidenceScore: number;
  timestamp: string;
  actionTaken: 'Flagged' | 'Warning Issued' | 'Match Forfeited' | 'Account Suspended';
}

export interface Web3Badge {
  id: string;
  name: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  imageUrl: string;
  txHash: string;
  mintedDate: string;
  mintable: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  description: string;
  color: string;
  questionCount: number;
}
