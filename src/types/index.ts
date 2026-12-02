export type LessonLevel = 'Başlanğıc' | 'İbtidai' | 'Orta' | 'İrəli' | 'Ekspert';
export type Difficulty = 'Asan' | 'Orta' | 'Çətin';

export type DiagramType =
  | 'informatics'
  | 'hardware'
  | 'software'
  | 'os'
  | 'files'
  | 'word'
  | 'excel'
  | 'powerpoint'
  | 'algorithm'
  | 'flowchart'
  | 'binary'
  | 'numbers'
  | 'data'
  | 'cyber'
  | 'programming'
  | 'python'
  | 'web'
  | 'ai';

export interface LessonSection {
  heading: string;
  text: string;
  example?: string;
}

export interface PracticeQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface Lesson {
  id: string;
  title: string;
  level: LessonLevel;
  durationMinutes: number;
  xpReward: number;
  summary: string;
  diagramType: DiagramType;
  sections: LessonSection[];
  keyPoints: string[];
  practice: PracticeQuestion[];
}

export interface QuizQuestion {
  id: string;
  topic: string;
  level: LessonLevel;
  difficulty: Difficulty;
  type: 'mcq' | 'tf';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Competition {
  id: string;
  title: string;
  category: 'Gündəlik' | 'Həftəlik' | 'Mövzu' | 'Sürət';
  description: string;
  durationSeconds: number;
  questionCount: number;
  xpReward: number;
  minXpRequired: number;
  topic: string;
}

export interface CompetitionResult {
  id: string;
  competitionId: string;
  competitionTitle: string;
  username: string;
  avatar: string;
  score: number;
  total: number;
  timeSpent: number;
  date: string;
  isDemo?: boolean;
}

export interface QuizAttempt {
  id: string;
  title: string;
  score: number;
  total: number;
  xpEarned: number;
  date: string;
}

export interface UserProfile {
  id: string;
  username: string;
  avatar: string;
  xp: number;
  weeklyXp: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: string[];
  badges: string[];
  playedGames: string[];
  claimedMissions: string[];
  quizHistory: QuizAttempt[];
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  avatar: string;
  xp: number;
  weeklyXp: number;
  isDemo: boolean;
}
