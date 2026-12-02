import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Clock, Lock, Trophy, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Competition, QuizQuestion } from '../types';

export const CompetitionsPage: React.FC = () => {
  const { competitions, competitionResults, questions, profile, recordCompetitionResult } = useApp();
  const [activeComp, setActiveComp] = useState<Competition | null>(null);
  const [compQuestions, setCompQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [finished, setFinished] = useState<{ score: number; total: number; timeSpent: number } | null>(null);

  const scoreRef = useRef(score);
  scoreRef.current = score;
  const timeLeftRef = useRef(timeLeft);
  timeLeftRef.current = timeLeft;

  const startCompetition = (comp: Competition) => {
    const pool =
      comp.topic === 'Hamısı'
        ? questions
        : questions.filter((q) => q.topic === comp.topic || q.level === 'Orta' || q.level === 'İrəli');
    const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(comp.questionCount, pool.length));
    setActiveComp(comp);
    setCompQuestions(selected);
    setIdx(0);
    setScore(0);
    setTimeLeft(comp.durationSeconds);
    setFinished(null);
  };

  const completeComp = useCallback(
    (finalScore: number) => {
      if (!activeComp) return;
      const spent = Math.max(1, activeComp.durationSeconds - timeLeftRef.current);
      const total = Math.max(1, compQuestions.length);
      const earned = Math.round((finalScore / total) * activeComp.xpReward);
      recordCompetitionResult(
        {
          competitionId: activeComp.id,
          competitionTitle: activeComp.title,
          score: finalScore,
          total,
          timeSpent: spent,
        },
        earned
      );
      setFinished({ score: finalScore, total, timeSpent: spent });
    },
    [activeComp, compQuestions.length, recordCompetitionResult]
  );

  useEffect(() => {
    if (!activeComp || finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          window.clearInterval(timer);
          completeComp(scoreRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeComp, finished, completeComp]);

  if (activeComp) {
    if (finished) {
      return (
        <div className="mx-auto max-w-2xl px-4 py-10">
          <div className="surface-card rounded-3xl p-8 text-center shadow-sm">
            <Trophy className="mx-auto h-14 w-14 text-amber-500" aria-hidden="true" />
            <h1 className="mt-4 text-3xl font-black text-slate-900">{activeComp.title} — Nəticə</h1>
            <p className="mt-2 text-lg font-bold text-violet-700 tabular-nums">
              {finished.score} / {finished.total} düzgün cavab · {finished.timeSpent} saniyə
            </p>
            <button
              type="button"
              onClick={() => setActiveComp(null)}
              className="mt-6 rounded-xl bg-violet-600 px-6 py-3 text-sm font-black text-white hover:bg-violet-700"
            >
              Yarışlara qayıt
            </button>
          </div>
        </div>
      );
    }

    const q = compQuestions[idx];
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="surface-card rounded-3xl p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <span className="text-sm font-black text-violet-700 tabular-nums">
              {activeComp.title} · {idx + 1}/{compQuestions.length}
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-rose-100 px-3 py-1 font-mono text-sm font-bold text-rose-800 tabular-nums">
              <Clock className="h-4 w-4" aria-hidden="true" /> {timeLeft} san
            </span>
          </div>
          <h2 className="mt-5 text-xl font-black text-slate-900">{q?.question}</h2>
          <div className="mt-5 space-y-2.5">
            {q?.options.map((opt, oIdx) => (
              <button
                key={oIdx}
                type="button"
                onClick={() => {
                  const nextScore = oIdx === q.correctIndex ? score + 1 : score;
                  setScore(nextScore);
                  if (idx + 1 < compQuestions.length) setIdx((i) => i + 1);
                  else completeComp(nextScore);
                }}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-bold transition hover:border-violet-500 hover:bg-violet-50"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Yarışlar və Turnirlər</h1>
        <p className="mt-1 max-w-3xl text-slate-600">
          Gündəlik, həftəlik, mövzu əsaslı və sürət yarışlarında iştirak et. Tək-oyunçulu vaxt yarışı tam aktivdir; real vaxt çoxoyunçulu rejim üçün backend (Firebase/WebSocket) qoşulması tələb olunur.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {competitions.map((comp) => {
          const locked = profile.xp < comp.minXpRequired;
          return (
            <div key={comp.id} className="surface-card flex flex-col justify-between rounded-3xl p-6 shadow-sm">
              <div>
                <p className="text-xs font-bold text-slate-500 tabular-nums">
                  {comp.category} · {comp.durationSeconds} san · {comp.questionCount} sual · +{comp.xpReward} XP
                </p>
                <h2 className="mt-2 text-xl font-black text-slate-900">{comp.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{comp.description}</p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-bold text-slate-500">
                  {comp.minXpRequired > 0 ? `Tələb: ${comp.minXpRequired} XP` : 'Hər kəs üçün açıq'}
                </span>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => startCompetition(comp)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black ${
                    locked
                      ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                      : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-sm hover:opacity-95'
                  }`}
                >
                  {locked ? (
                    <>
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Kilidlidir ({comp.minXpRequired} XP)
                    </>
                  ) : (
                    <>
                      <Zap className="h-3.5 w-3.5" aria-hidden="true" /> Yarışa qoşul
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="surface-card rounded-3xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-black text-slate-900">Son Yarış Nəticələri</h2>
          <span className="text-xs font-semibold text-slate-500">Nümunə qeydlər ayrıca işarələnib</span>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-extrabold text-slate-500">
                <th className="py-2.5 pr-4">İştirakçı</th>
                <th className="py-2.5 pr-4">Yarış</th>
                <th className="py-2.5 pr-4">Nəticə</th>
                <th className="py-2.5 pr-4">Vaxt</th>
                <th className="py-2.5">Tarix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {competitionResults.map((r) => (
                <tr key={r.id}>
                  <td className="py-3 pr-4 font-bold text-slate-900">
                    <span className="mr-1.5" aria-hidden="true">{r.avatar}</span>
                    {r.username}
                    {r.isDemo && <span className="ml-1.5 text-xs font-normal text-slate-500">(Nümunə)</span>}
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{r.competitionTitle}</td>
                  <td className="py-3 pr-4 font-mono font-bold text-violet-700 tabular-nums">{r.score}/{r.total}</td>
                  <td className="py-3 pr-4 font-mono text-slate-600 tabular-nums">{r.timeSpent} san</td>
                  <td className="py-3 font-mono text-xs text-slate-500 tabular-nums">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
