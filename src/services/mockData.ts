import { User, Question, Category, Tournament, PowerUp, Web3Badge, AiCoachInsight } from '../types/quiz';

export const MOCK_USERS: Record<string, User> = {
  player: {
    id: 'usr-101',
    username: 'ApexQuizzer',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
    role: 'player',
    level: 42,
    xp: 8450,
    nextLevelXp: 10000,
    rating: 1850,
    rankTitle: 'Grandmaster II',
    winRate: 74.5,
    gamesPlayed: 320,
    victories: 238,
    currentStreak: 7,
    bestStreak: 19,
    coins: 4850,
    activeFrame: 'border-cyan-400 shadow-neon-cyan',
    walletConnected: true,
    walletAddress: '0x71C...49A2'
  },
  organizer: {
    id: 'usr-202',
    username: 'EsportsDirector',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'organizer',
    level: 60,
    xp: 15400,
    nextLevelXp: 20000,
    rating: 2100,
    rankTitle: 'Tournament Director',
    winRate: 81.2,
    gamesPlayed: 500,
    victories: 406,
    currentStreak: 12,
    bestStreak: 25,
    coins: 12400,
    activeFrame: 'border-yellow-400 shadow-neon-gold',
    walletConnected: true,
    walletAddress: '0x99A...88F1'
  },
  admin: {
    id: 'usr-303',
    username: 'SystemAdmin_AI',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'admin',
    level: 99,
    xp: 99999,
    nextLevelXp: 100000,
    rating: 2800,
    rankTitle: 'Overlord Sentinel',
    winRate: 92.0,
    gamesPlayed: 1200,
    victories: 1104,
    currentStreak: 30,
    bestStreak: 50,
    coins: 99900,
    activeFrame: 'border-purple-500 shadow-neon-purple',
    walletConnected: true,
    walletAddress: '0x000...0001'
  },
  guest: {
    id: 'usr-404',
    username: 'ChallengerGuest',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    role: 'guest',
    level: 1,
    xp: 120,
    nextLevelXp: 500,
    rating: 1000,
    rankTitle: 'Novice Recruit',
    winRate: 50.0,
    gamesPlayed: 4,
    victories: 2,
    currentStreak: 1,
    bestStreak: 2,
    coins: 200,
    walletConnected: false
  }
};

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-ai',
    name: 'Artificial Intelligence',
    iconName: 'Cpu',
    description: 'LLMs, Neural Networks, Computer Vision & Deep Learning',
    color: 'from-cyan-500 to-blue-600',
    questionCount: 450
  },
  {
    id: 'cat-tech',
    name: 'Technology & Code',
    iconName: 'Code',
    description: 'Full-stack Web, Microservices, Cloud & Algorithms',
    color: 'from-purple-500 to-indigo-600',
    questionCount: 820
  },
  {
    id: 'cat-science',
    name: 'Science & Physics',
    iconName: 'Atom',
    description: 'Quantum Mechanics, Astrophysics & Molecular Biology',
    color: 'from-emerald-500 to-teal-600',
    questionCount: 610
  },
  {
    id: 'cat-history',
    name: 'World History',
    iconName: 'Landmark',
    description: 'Ancient Empires, Revolutions & Modern Geopolitics',
    color: 'from-amber-500 to-orange-600',
    questionCount: 540
  },
  {
    id: 'cat-pop',
    name: 'Pop Culture & Gaming',
    iconName: 'Gamepad2',
    description: 'Esports lore, Sci-Fi Movies, Music & Gaming trivia',
    color: 'from-pink-500 to-rose-600',
    questionCount: 730
  },
  {
    id: 'cat-math',
    name: 'Mathematics',
    iconName: 'Calculator',
    description: 'Linear Algebra, Calculus, Probability & Game Theory',
    color: 'from-blue-500 to-cyan-600',
    questionCount: 390
  }
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q-101',
    category: 'Artificial Intelligence',
    topic: 'Transformer Architecture',
    difficulty: 'hard',
    questionText: 'In the seminal paper "Attention Is All You Need" (Vaswani et al.), what mechanism replaces traditional recurrence (RNNs) for sequence modeling?',
    options: [
      'Multi-Head Self-Attention',
      'Convolutional Gated Recurrent Units',
      'Standard Feed-Forward Highway Networks',
      'Recursive Autoencoders with Max Pooling'
    ],
    correctAnswerIndex: 0,
    explanation: 'Multi-Head Self-Attention allows models to jointly attend to information from different representation subspaces at different positions without sequential RNN steps.',
    source: 'Standard Bank'
  },
  {
    id: 'q-102',
    category: 'Technology & Code',
    topic: 'React Core Engine',
    difficulty: 'medium',
    questionText: 'What is the purpose of React 18 Concurrent Rendering Fiber architecture?',
    codeSnippet: 'const [isPending, startTransition] = useTransition();',
    options: [
      'Allows rendering to be paused, resumed, or aborted to keep UI responsive during heavy updates',
      'Forces all state updates to occur synchronously on the main UI thread',
      'Eliminates the virtual DOM completely in favor of direct DOM mutations',
      'Automatically converts JS components into native WebAssembly binaries'
    ],
    correctAnswerIndex: 0,
    explanation: 'Concurrent React allows non-urgent updates (inside startTransition) to be interrupted by high-priority user inputs (like typing).',
    source: 'Standard Bank'
  },
  {
    id: 'q-103',
    category: 'Science & Physics',
    topic: 'Quantum Mechanics',
    difficulty: 'expert',
    questionText: 'What phenomenon did Albert Einstein famously refer to as "spooky action at a distance"?',
    options: [
      'Quantum Entanglement',
      'Quantum Tunneling',
      'Wave-Particle Duality',
      'Heisenberg Uncertainty Shift'
    ],
    correctAnswerIndex: 0,
    explanation: 'Quantum Entanglement occurs when pairs or groups of particles interact such that the state of each particle cannot be described independently.',
    source: 'Standard Bank'
  },
  {
    id: 'q-104',
    category: 'World History',
    topic: 'Space Exploration',
    difficulty: 'medium',
    questionText: 'Which spacecraft became the first human-made object to exit the heliosphere into interstellar space?',
    options: [
      'Voyager 1',
      'Apollo 11',
      'Pioneer 10',
      'New Horizons'
    ],
    correctAnswerIndex: 0,
    explanation: 'Voyager 1 crossed the heliopause in August 2012 to become the first human-made object in interstellar space.',
    source: 'Standard Bank'
  },
  {
    id: 'q-105',
    category: 'Pop Culture & Gaming',
    topic: 'Esports History',
    difficulty: 'easy',
    questionText: 'Which game hosted the inaugural "International 2011" tournament in Frankfurt with a ground-breaking $1.6 Million prize pool?',
    options: [
      'Dota 2',
      'League of Legends',
      'Counter-Strike 1.6',
      'StarCraft II'
    ],
    correctAnswerIndex: 0,
    explanation: 'Valve hosted the first Dota 2 International in 2011 during Gamescom in Cologne/Frankfurt.',
    source: 'Standard Bank'
  }
];

export const MOCK_POWERUPS: PowerUp[] = [
  {
    type: '5050',
    name: '50:50 Eliminator',
    icon: 'Zap',
    description: 'Removes two incorrect answer choices instantly.',
    count: 5,
    costCoins: 150
  },
  {
    type: 'freeze',
    name: 'Cyber Freeze',
    icon: 'Snowflake',
    description: 'Freezes all opponents for 3 seconds.',
    count: 3,
    costCoins: 250
  },
  {
    type: 'double',
    name: 'Double Points',
    icon: 'Flame',
    description: 'Doubles the XP & score earned for this question.',
    count: 4,
    costCoins: 200
  },
  {
    type: 'extratime',
    name: 'Time Warp',
    icon: 'Clock',
    description: 'Adds +10 seconds extra to the countdown timer.',
    count: 6,
    costCoins: 100
  },
  {
    type: 'shield',
    name: 'Aegis Shield',
    icon: 'Shield',
    description: 'Protects your streak if you choose an incorrect answer.',
    count: 2,
    costCoins: 300
  },
  {
    type: 'hint',
    name: 'AI Hint Probe',
    icon: 'Lightbulb',
    description: 'Reveals a clue from the AI Quiz Host.',
    count: 4,
    costCoins: 120
  }
];

export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: 'trn-501',
    title: 'Global AI Masters Esports Championship',
    category: 'Artificial Intelligence',
    prizePool: '$10,000 USDT + 50,000 Coins',
    prizeCoins: 50000,
    participantsCount: 32,
    maxParticipants: 32,
    startTime: 'LIVE NOW',
    format: 'Knockout Bracket',
    status: 'Live',
    bannerUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80',
    bracketMatches: [
      {
        id: 'm-1',
        round: 3,
        player1: { id: 'p1', name: 'ApexQuizzer', avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100', score: 1450, streak: 5, isBot: false, status: 'alive' },
        player2: { id: 'p2', name: 'NeuroByte', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100', score: 1200, streak: 2, isBot: false, status: 'alive' },
        status: 'live'
      },
      {
        id: 'm-2',
        round: 3,
        player1: { id: 'p3', name: 'QuantumVortex', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', score: 1380, streak: 4, isBot: false, status: 'alive' },
        player2: { id: 'p4', name: 'GlitchHunter', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', score: 950, streak: 1, isBot: true, status: 'alive' },
        status: 'live'
      }
    ]
  },
  {
    id: 'trn-502',
    title: 'Cyber Code Sprint 2026',
    category: 'Technology & Code',
    prizePool: '25,000 Coins + NFT Badge',
    prizeCoins: 25000,
    participantsCount: 18,
    maxParticipants: 64,
    startTime: 'Today, 20:00 UTC',
    format: 'Knockout Bracket',
    status: 'Upcoming',
    bannerUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    bracketMatches: []
  }
];

export const MOCK_WEB3_BADGES: Web3Badge[] = [
  {
    id: 'nft-01',
    name: 'Genesis Quiz Titan',
    description: 'Awarded for placing top 3 in the inaugural QuizBattle AI World Series.',
    rarity: 'Legendary',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    txHash: '0x88f...a91c',
    mintedDate: '2026-06-15',
    mintable: false
  },
  {
    id: 'nft-02',
    name: 'AI Mastermind Crest',
    description: 'Achieved 100% accuracy on Expert level AI & Machine Learning quizzes.',
    rarity: 'Epic',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=200&auto=format&fit=crop&q=80',
    txHash: '0x44b...112e',
    mintedDate: '2026-07-01',
    mintable: false
  },
  {
    id: 'nft-03',
    name: '20-Streak Overlord',
    description: 'Maintained a 20+ question answer streak in a live 1v1 battle.',
    rarity: 'Rare',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=200&auto=format&fit=crop&q=80',
    txHash: 'Unminted',
    mintedDate: 'Pending',
    mintable: true
  }
];

export const MOCK_AI_COACH: AiCoachInsight = {
  overallScore: 88,
  accuracyRate: 78.5,
  avgTimePerQuestionSec: 4.2,
  strongCategories: ['Artificial Intelligence', 'Technology & Code', 'Pop Culture & Gaming'],
  weakCategories: ['Mathematics', 'World History'],
  studyPlan: [
    { topic: 'Linear Algebra & Matrices', action: 'Complete 10 AI practice questions', targetScore: 85 },
    { topic: '20th Century Geopolitics', action: 'Review notes OCR generator module', targetScore: 80 }
  ],
  skillRadar: [
    { category: 'AI & ML', rating: 92 },
    { category: 'Tech & Code', rating: 88 },
    { category: 'Pop Culture', rating: 85 },
    { category: 'Science', rating: 74 },
    { category: 'History', rating: 62 },
    { category: 'Mathematics', rating: 55 }
  ]
};
