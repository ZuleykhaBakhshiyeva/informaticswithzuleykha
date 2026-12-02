import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  Competition,
  CompetitionResult,
  LeaderboardEntry,
  Lesson,
  QuizAttempt,
  QuizQuestion,
  UserProfile,
} from '../types';
import { INITIAL_LESSONS } from '../data/lessons';
import { INITIAL_QUESTIONS } from '../data/quizzes';
import {
  DEMO_COMPETITION_RESULTS,
  DEMO_LEADERBOARD,
  INITIAL_COMPETITIONS,
} from '../data/competitions';

export interface BadgeDef {
  id: string;
  name: string;
  desc: string;
  icon: string;
}

export const ALL_BADGES: BadgeDef[] = [
  { id: 'first_lesson', name: 'İlk Addım', desc: 'İlk dərsini uğurla tamamladın', icon: '📘' },
  { id: 'five_lessons', name: 'Bilgi Axtaran', desc: '5 dərs tamamladın', icon: '🎓' },
  { id: 'game_master', name: 'Oyun Ustası', desc: 'Ən azı 3 fərqli oyun oynadın', icon: '🎮' },
  { id: 'quiz_champ', name: 'Test Çempionu', desc: 'Testdə 80%+ nəticə göstərdin', icon: '🏆' },
  { id: 'exam_hero', name: 'İmtahan Qəhrəmanı', desc: 'İmtahan rejimini bitirdin', icon: '📝' },
  { id: 'cyber_shield', name: 'Kiber Qalxan', desc: 'Kibertəhlükəsizlik oyununu 100% keçdin', icon: '🛡️' },
  { id: 'streak_fire', name: 'Alovlu Ardıcıllıq', desc: 'Gündəlik missiyanı tamamladın', icon: '🔥' },
  { id: 'xp_legend', name: 'XP Əfsanəsi', desc: '500+ XP topladın', icon: '👑' },
];

export const AVATAR_OPTIONS = ['🦊', '🐼', '🦄', '🦉', '🚀', '🤖', '🐱', '🦁'];

const STORAGE_KEY = 'iwz_local_progress_v1';

export const getToday = () => new Date().toISOString().slice(0, 10);

export const calcLevel = (xp: number) => Math.floor(Math.sqrt(xp / 50)) + 1;
export const nextLevelXp = (level: number) => level * level * 50;
export const prevLevelXp = (level: number) => (level - 1) * (level - 1) * 50;

const defaultProfile = (): UserProfile => ({
  id: 'local-student',
  username: 'Tələbə',
  avatar: '🦊',
  xp: 0,
  weeklyXp: 0,
  streak: 1,
  lastActiveDate: getToday(),
  completedLessons: [],
  badges: [],
  playedGames: [],
  claimedMissions: [],
  quizHistory: [],
});

interface StoredState {
  profile: UserProfile;
  competitionResults: CompetitionResult[];
}

interface AppContextType {
  profile: UserProfile;
  lessons: Lesson[];
  questions: QuizQuestion[];
  competitions: Competition[];
  competitionResults: CompetitionResult[];
  leaderboard: LeaderboardEntry[];
  toast: string | null;
  clearToast: () => void;
  updateProfileInfo: (username: string, avatar: string) => void;
  completeLesson: (lessonId: string, xp: number) => void;
  recordGamePlay: (gameId: string, xp: number, perfectCyber?: boolean) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'id' | 'date'>, isExam?: boolean) => void;
  recordCompetitionResult: (
    res: Omit<CompetitionResult, 'id' | 'date' | 'username' | 'avatar'>,
    xpEarned: number
  ) => void;
  claimMission: (missionId: string, xpReward: number) => void;
  resetLocalProgress: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredState>;
        if (parsed.profile) return parsed.profile;
      }
    } catch {
      // ignore corrupted storage
    }
    return defaultProfile();
  });

  const [competitionResults, setCompetitionResults] = useState<CompetitionResult[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredState>;
        if (Array.isArray(parsed.competitionResults) && parsed.competitionResults.length > 0) {
          return parsed.competitionResults;
        }
      }
    } catch {
      // ignore
    }
    return DEMO_COMPETITION_RESULTS;
  });

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  useEffect(() => {
    try {
      const payload: StoredState = { profile, competitionResults };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota error
    }
  }, [profile, competitionResults]);

  const applyActivityUpdate = (updater: (prev: UserProfile) => UserProfile) => {
    setProfile((prev) => {
      const today = getToday();
      let nextStreak = prev.streak;
      if (prev.lastActiveDate !== today) {
        const prevTime = new Date(prev.lastActiveDate).getTime();
        const currTime = new Date(today).getTime();
        const diffDays = Math.round((currTime - prevTime) / (1000 * 60 * 60 * 24));
        nextStreak = diffDays === 1 ? prev.streak + 1 : 1;
      }

      const next = updater({ ...prev, streak: nextStreak, lastActiveDate: today });

      const badges = new Set(next.badges);
      if (next.completedLessons.length >= 1) badges.add('first_lesson');
      if (next.completedLessons.length >= 5) badges.add('five_lessons');
      if (next.playedGames.length >= 3) badges.add('game_master');
      if (next.streak >= 3 || next.claimedMissions.length >= 1) badges.add('streak_fire');
      if (next.xp >= 500) badges.add('xp_legend');
      next.badges = Array.from(badges);

      return next;
    });
  };

  const updateProfileInfo = (username: string, avatar: string) => {
    const clean = username.trim().slice(0, 28) || 'Tələbə';
    applyActivityUpdate((p) => ({ ...p, username: clean, avatar }));
    showToast('Profil məlumatları yadda saxlanıldı!');
  };

  const completeLesson = (lessonId: string, xp: number) => {
    const alreadyDone = profile.completedLessons.includes(lessonId);
    applyActivityUpdate((p) => {
      if (p.completedLessons.includes(lessonId)) return p;
      return {
        ...p,
        xp: p.xp + xp,
        weeklyXp: p.weeklyXp + xp,
        completedLessons: [...p.completedLessons, lessonId],
      };
    });
    showToast(alreadyDone ? 'Dərs təkrarlandı!' : `Təbriklər! +${xp} XP qazandın!`);
  };

  const recordGamePlay = (gameId: string, xp: number, perfectCyber = false) => {
    applyActivityUpdate((p) => {
      const played = p.playedGames.includes(gameId) ? p.playedGames : [...p.playedGames, gameId];
      const badges =
        perfectCyber && !p.badges.includes('cyber_shield')
          ? [...p.badges, 'cyber_shield']
          : p.badges;
      return {
        ...p,
        xp: p.xp + xp,
        weeklyXp: p.weeklyXp + xp,
        playedGames: played,
        badges,
      };
    });
    if (xp > 0) showToast(`Oyun tamamlandı! +${xp} XP qazandın!`);
  };

  const recordQuizAttempt = (attempt: Omit<QuizAttempt, 'id' | 'date'>, isExam = false) => {
    const pct = attempt.total > 0 ? (attempt.score / attempt.total) * 100 : 0;
    applyActivityUpdate((p) => {
      const badges = new Set(p.badges);
      if (pct >= 80) badges.add('quiz_champ');
      if (isExam) badges.add('exam_hero');
      const fullAttempt: QuizAttempt = {
        ...attempt,
        id: `qa-${Date.now()}`,
        date: getToday(),
      };
      return {
        ...p,
        xp: p.xp + attempt.xpEarned,
        weeklyXp: p.weeklyXp + attempt.xpEarned,
        badges: Array.from(badges),
        quizHistory: [fullAttempt, ...p.quizHistory].slice(0, 30),
      };
    });
    showToast(`Test tamamlandı! +${attempt.xpEarned} XP qazandın!`);
  };

  const recordCompetitionResult = (
    res: Omit<CompetitionResult, 'id' | 'date' | 'username' | 'avatar'>,
    xpEarned: number
  ) => {
    const entry: CompetitionResult = {
      ...res,
      id: `cr-${Date.now()}`,
      username: profile.username,
      avatar: profile.avatar,
      date: getToday(),
      isDemo: false,
    };
    setCompetitionResults((prev) => [entry, ...prev].slice(0, 25));
    applyActivityUpdate((p) => ({
      ...p,
      xp: p.xp + xpEarned,
      weeklyXp: p.weeklyXp + xpEarned,
    }));
    showToast(`Yarış tamamlandı! +${xpEarned} XP qazandın!`);
  };

  const claimMission = (missionId: string, xpReward: number) => {
    const key = `${getToday()}:${missionId}`;
    if (profile.claimedMissions.includes(key)) return;
    applyActivityUpdate((p) => ({
      ...p,
      xp: p.xp + xpReward,
      weeklyXp: p.weeklyXp + xpReward,
      claimedMissions: [...p.claimedMissions, key],
    }));
    showToast(`Gündəlik missiya mükafatı alındı: +${xpReward} XP!`);
  };

  const resetLocalProgress = () => {
    const fresh = defaultProfile();
    setProfile(fresh);
    setCompetitionResults(DEMO_COMPETITION_RESULTS);
    showToast('Lokal irəliləyiş sıfırlandı.');
  };

  const leaderboard: LeaderboardEntry[] = useMemo(() => {
    const userEntry: LeaderboardEntry = {
      id: profile.id,
      username: profile.username,
      avatar: profile.avatar,
      xp: profile.xp,
      weeklyXp: profile.weeklyXp,
      isDemo: false,
    };
    return [userEntry, ...DEMO_LEADERBOARD].sort((a, b) => b.xp - a.xp);
  }, [profile]);

  return (
    <AppContext.Provider
      value={{
        profile,
        lessons: INITIAL_LESSONS,
        questions: INITIAL_QUESTIONS,
        competitions: INITIAL_COMPETITIONS,
        competitionResults,
        leaderboard,
        toast,
        clearToast: () => setToast(null),
        updateProfileInfo,
        completeLesson,
        recordGamePlay,
        recordQuizAttempt,
        recordCompetitionResult,
        claimMission,
        resetLocalProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp AppProvider daxilində istifadə edilməlidir');
  return ctx;
};
