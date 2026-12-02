import { Competition, CompetitionResult, LeaderboardEntry } from '../types';

export const INITIAL_COMPETITIONS: Competition[] = [
  {
    id: 'comp-daily',
    title: 'Günün İldırım Çəllənci',
    category: 'Gündəlik',
    description: '60 saniyə ərzində 6 qarışıq sualı cavablandır və gündəlik bonus XP qazan.',
    durationSeconds: 60,
    questionCount: 6,
    xpReward: 90,
    minXpRequired: 0,
    topic: 'Hamısı',
  },
  {
    id: 'comp-weekly',
    title: 'Həftəlik İnformatika Kuboku',
    category: 'Həftəlik',
    description: 'Bütün mövzulardan 10 suallıq həftəlik turnir. Reytinq cədvəlində yüksəl!',
    durationSeconds: 120,
    questionCount: 10,
    xpReward: 150,
    minXpRequired: 0,
    topic: 'Hamısı',
  },
  {
    id: 'comp-binary',
    title: 'İkilik Kod və Alqoritm Yarışı',
    category: 'Mövzu',
    description: 'Say sistemləri, blok-sxemlər və alqoritmlər üzrə xüsusi mövzu yarışı.',
    durationSeconds: 90,
    questionCount: 8,
    xpReward: 130,
    minXpRequired: 50,
    topic: 'İkilik say sistemi',
  },
  {
    id: 'comp-cyber',
    title: 'Kiber Qalxan və Python Turniri',
    category: 'Sürət',
    description: 'Kibertəhlükəsizlik, Python və Veb üzrə yüksək səviyyəli sürət yarışı.',
    durationSeconds: 90,
    questionCount: 8,
    xpReward: 200,
    minXpRequired: 150,
    topic: 'İnternet və kibertəhlükəsizlik',
  },
];

// Şəffaflıq üçün nümunə məlumatlar "isDemo: true" olaraq işarələnir
export const DEMO_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'demo-1', username: 'Züleyxa_Pro', avatar: '🦊', xp: 920, weeklyXp: 340, isDemo: true },
  { id: 'demo-2', username: 'Aysel_Dev', avatar: '🦄', xp: 760, weeklyXp: 290, isDemo: true },
  { id: 'demo-3', username: 'Murad_Code', avatar: '🚀', xp: 640, weeklyXp: 210, isDemo: true },
  { id: 'demo-4', username: 'Nərmin_AI', avatar: '🐼', xp: 510, weeklyXp: 185, isDemo: true },
  { id: 'demo-5', username: 'Tural_Bit', avatar: '🦉', xp: 390, weeklyXp: 140, isDemo: true },
];

export const DEMO_COMPETITION_RESULTS: CompetitionResult[] = [
  {
    id: 'cr-1',
    competitionId: 'comp-daily',
    competitionTitle: 'Günün İldırım Çəllənci',
    username: 'Züleyxa_Pro',
    avatar: '🦊',
    score: 6,
    total: 6,
    timeSpent: 34,
    date: '2026-12-01',
    isDemo: true,
  },
  {
    id: 'cr-2',
    competitionId: 'comp-weekly',
    competitionTitle: 'Həftəlik İnformatika Kuboku',
    username: 'Aysel_Dev',
    avatar: '🦄',
    score: 9,
    total: 10,
    timeSpent: 78,
    date: '2026-12-01',
    isDemo: true,
  },
];
