import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Clock, FileSpreadsheet, RotateCcw, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Difficulty, LessonLevel, QuizQuestion } from '../types';

export const QuizzesPage: React.FC = () => {
  const { questions, recordQuizAttempt } = useApp();

  const [mode, setMode] = useState<'setup' | 'running' | 'results'>('setup');
  const [isExamMode, setIsExamMode] = useState(false);
  const [examSize, setExamSize] = useState<10 | 20 | 30>(10);

  const [topicFilter, setTopicFilter] = useState('Hamısı');
  const [levelFilter, setLevelFilter] = useState<'Hamısı' | LessonLevel>('Hamısı');
  const [diffFilter, setDiffFilter] = useState<'Hamısı' | Difficulty>('Hamısı');
  const [timed, setTimed] = useState(true);

  const [activeSet, setActiveSet] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [instantFeedback, setInstantFeedback] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const activeSetRef = useRef(activeSet);
  activeSetRef.current = activeSet;
  const isExamRef = useRef(isExamMode);
  isExamRef.current = isExamMode;

  const topics = useMemo(() => ['Hamısı', ...Array.from(new Set(questions.map((q) => q.topic)))], [questions]);

  const filteredPool = useMemo(() => {
    return questions.filter((q) => {
      const mTopic = topicFilter === 'Hamısı' || q.topic === topicFilter;
      const mLevel = levelFilter === 'Hamısı' || q.level === levelFilter;
      const mDiff = diffFilter === 'Hamısı' || q.difficulty === diffFilter;
      return mTopic && mLevel && mDiff;
    });
  }, [questions, topicFilter, levelFilter, diffFilter]);

  const finishQuiz = useCallback(
    (currentAnswers: Record<string, number>, set: QuizQuestion[], examFlag: boolean) => {
      const correct = set.filter((q) => currentAnswers[q.id] === q.correctIndex).length;
      const xp = correct * 15 + (examFlag ? 40 : 15);
      recordQuizAttempt(
        {
          title: examFlag ? `İmtahan Rejimi (${set.length} sual)` : `Test: ${topicFilter}`,
          score: correct,
          total: set.length,
          xpEarned: xp,
        },
        examFlag
      );
      setMode('results');
    },
    [recordQuizAttempt, topicFilter]
  );

  useEffect(() => {
    if (mode !== 'running' || !timed) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finishQuiz(answersRef.current, activeSetRef.current, isExamRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timed, finishQuiz]);

  const startTest = (exam: boolean, size?: 10 | 20 | 30) => {
    const source = exam ? [...questions] : [...filteredPool];
    const shuffled = source.sort(() => Math.random() - 0.5);
    const chosen = exam && size ? shuffled.slice(0, Math.min(size, shuffled.length)) : shuffled.slice(0, 10);
    if (chosen.length === 0) return;

    setIsExamMode(exam);
    setActiveSet(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setInstantFeedback(false);
    setSecondsLeft(chosen.length * 25);
    setMode('running');
  };

  const formatTime = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

  if (mode === 'running' && activeSet[currentIdx]) {
    const q = activeSet[currentIdx];
    const picked = answers[q.id];

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <div className="surface-card rounded-3xl p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-extrabold text-violet-700">
                {isExamMode ? 'İmtahan Rejimi' : q.topic} · {q.difficulty} · {q.level}
              </p>
              <p className="text-sm font-bold text-slate-500 tabular-nums">
                Sual {currentIdx + 1} / {activeSet.length}
              </p>
            </div>
            {timed && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-rose-100 px-3 py-1.5 font-mono text-sm font-bold text-rose-800 tabular-nums">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {formatTime(secondsLeft)}
              </span>
            )}
          </div>

          <h2 className="mt-5 text-xl font-black text-slate-900">{q.question}</h2>

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, idx) => {
              let cls = 'border-slate-200 bg-white text-slate-800 hover:border-violet-400';
              if (instantFeedback) {
                if (idx === q.correctIndex) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                else if (picked === idx) cls = 'border-rose-600 bg-rose-50 text-rose-900';
              } else if (picked === idx) {
                cls = 'border-violet-600 bg-violet-50 text-violet-900';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={instantFeedback}
                  onClick={() => {
                    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                    setInstantFeedback(true);
                  }}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-bold transition ${cls}`}
                >
                  <span>{opt}</span>
                  {instantFeedback && idx === q.correctIndex && <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />}
                  {instantFeedback && picked === idx && idx !== q.correctIndex && <XCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {instantFeedback && (
            <div className="mt-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm font-semibold text-indigo-950">
              <span className="font-extrabold">İzah: </span>{q.explanation}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            {currentIdx + 1 < activeSet.length ? (
              <button
                type="button"
                disabled={picked === undefined}
                onClick={() => {
                  setCurrentIdx((i) => i + 1);
                  setInstantFeedback(false);
                }}
                className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-black text-white disabled:opacity-40"
              >
                Növbəti sual
              </button>
            ) : (
              <button
                type="button"
                onClick={() => finishQuiz(answers, activeSet, isExamMode)}
                className="rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-3 text-sm font-black text-white"
              >
                Testi bitir və nəticəni gör
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'results') {
    const correct = activeSet.filter((q) => answers[q.id] === q.correctIndex).length;
    const pct = Math.round((correct / Math.max(1, activeSet.length)) * 100);

    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <div className="surface-card rounded-3xl p-8 text-center shadow-sm">
          <h1 className="text-3xl font-black text-slate-900">Nəticə Səhifəsi</h1>
          <p className="mt-2 font-mono text-5xl font-black text-violet-700 tabular-nums">{pct}%</p>
          <p className="mt-2 font-bold text-slate-600 tabular-nums">
            {activeSet.length} sualdan {correct} düzgün, {activeSet.length - correct} yanlış cavab.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => startTest(isExamMode, examSize)}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-black text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Testi təkrarla
            </button>
            <button
              type="button"
              onClick={() => setMode('setup')}
              className="rounded-xl bg-slate-100 px-5 py-3 text-sm font-black text-slate-700"
            >
              Parametrlərə qayıt
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {activeSet.map((q, i) => {
            const userAns = answers[q.id];
            const isOk = userAns === q.correctIndex;
            return (
              <div key={q.id} className={`rounded-2xl border p-4 ${isOk ? 'border-emerald-200 bg-emerald-50/70' : 'border-rose-200 bg-rose-50/70'}`}>
                <p className="font-bold text-slate-900">{i + 1}. {q.question}</p>
                <p className="mt-1 text-xs font-bold text-slate-700">
                  Sənin cavabın: {userAns !== undefined ? q.options[userAns] : 'Cavab verilməyib'} · Düzgün cavab: {q.options[q.correctIndex]}
                </p>
                <p className="mt-1 text-xs text-slate-600">{q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900">Testlər və İmtahan Rejimi</h1>
        <p className="mt-1 text-slate-600">
          Mövzu, səviyyə və çətinliyə görə fərdi test başlat və ya 10/20/30 suallıq İmtahan Rejimini sına.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="surface-card space-y-5 rounded-3xl p-6 shadow-sm lg:col-span-7">
          <h2 className="text-xl font-black text-slate-900">Fərdi Test Qurucusu</h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="topic-select" className="mb-1 block text-xs font-extrabold text-slate-600">Mövzu</label>
              <select
                id="topic-select"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="level-select" className="mb-1 block text-xs font-extrabold text-slate-600">Səviyyə</label>
              <select
                id="level-select"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value as 'Hamısı' | LessonLevel)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                {['Hamısı', 'Başlanğıc', 'İbtidai', 'Orta', 'İrəli', 'Ekspert'].map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="diff-select" className="mb-1 block text-xs font-extrabold text-slate-600">Çətinlik</label>
              <select
                id="diff-select"
                value={diffFilter}
                onChange={(e) => setDiffFilter(e.target.value as 'Hamısı' | Difficulty)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold"
              >
                {['Hamısı', 'Asan', 'Orta', 'Çətin'].map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} className="h-4 w-4 accent-violet-600" />
            Geri sayım taymeri aktiv olsun
          </label>

          <div className="flex items-center justify-between rounded-2xl bg-violet-50 px-4 py-3 text-sm font-bold text-violet-900">
            <span className="tabular-nums">Uyğun sual sayı: {filteredPool.length}</span>
            <button
              type="button"
              disabled={filteredPool.length === 0}
              onClick={() => startTest(false)}
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-black text-white hover:bg-violet-700 disabled:opacity-40"
            >
              Testi başlat
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-violet-700 via-fuchsia-600 to-cyan-600 p-6 text-white shadow-md lg:col-span-5">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-6 w-6 text-amber-300" aria-hidden="true" />
            <h2 className="text-xl font-black">İmtahan Rejimi</h2>
          </div>
          <p className="mt-2 text-sm text-violet-100">
            Bütün mövzulardan qarışıq suallarla real imtahan simulyasiyası. Sualların sayını seç:
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {([10, 20, 30] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setExamSize(sz)}
                className={`rounded-2xl py-3 text-center text-sm font-black transition tabular-nums ${
                  examSize === sz ? 'bg-white text-violet-700 shadow' : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                {sz} Sual
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => startTest(true, examSize)}
            className="mt-6 w-full rounded-2xl bg-amber-400 py-3.5 text-sm font-black text-slate-900 shadow-sm hover:bg-amber-300"
          >
            {examSize} Suallıq İmtahana Başla
          </button>
        </div>
      </div>
    </div>
  );
};
