import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Lesson, LessonLevel } from '../types';
import { LessonDiagram } from '../components/LessonDiagram';

const LEVELS: Array<'Hamısı' | LessonLevel> = ['Hamısı', 'Başlanğıc', 'İbtidai', 'Orta', 'İrəli', 'Ekspert'];

export const LessonsPage: React.FC = () => {
  const { lessons, questions, profile, completeLesson } = useApp();
  const [selectedLevel, setSelectedLevel] = useState<'Hamısı' | LessonLevel>('Hamısı');
  const [search, setSearch] = useState('');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  const [practiceChoice, setPracticeChoice] = useState<Record<number, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const filtered = useMemo(() => {
    return lessons.filter((l) => {
      const matchLvl = selectedLevel === 'Hamısı' || l.level === selectedLevel;
      const matchSearch =
        l.title.toLowerCase().includes(search.toLowerCase()) ||
        l.summary.toLowerCase().includes(search.toLowerCase());
      return matchLvl && matchSearch;
    });
  }, [lessons, selectedLevel, search]);

  const lessonQuiz = useMemo(() => {
    if (!activeLesson) return [];
    const matched = questions.filter((q) => q.topic === activeLesson.title);
    return matched.length > 0 ? matched : questions.slice(0, 2);
  }, [activeLesson, questions]);

  const openLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
    setPracticeChoice({});
    setQuizAnswers({});
    setQuizSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeLesson) {
    const isDone = profile.completedLessons.includes(activeLesson.id);
    const correctCount = lessonQuiz.filter((q) => quizAnswers[q.id] === q.correctIndex).length;

    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveLesson(null)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-violet-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Bütün dərslərə qayıt
        </button>

        <article className="surface-card space-y-7 rounded-3xl p-6 shadow-sm sm:p-8">
          <div className="space-y-2 border-b border-slate-100 pb-5">
            <p className="text-xs font-bold text-slate-500">
              {activeLesson.level} · {activeLesson.durationMinutes} dəq · +{activeLesson.xpReward} XP
              {isDone ? ' · Tamamlanıb' : ''}
            </p>
            <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">{activeLesson.title}</h1>
            <p className="text-base text-slate-600">{activeLesson.summary}</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-extrabold text-violet-800">Vizual Diaqram və Model</h2>
            <LessonDiagram type={activeLesson.diagramType} />
          </div>

          <div className="space-y-5">
            {activeLesson.sections.map((sec, i) => (
              <section key={i} className="space-y-2.5 border-b border-slate-100 pb-5 last:border-none last:pb-0">
                <h2 className="text-lg font-black text-slate-900">{sec.heading}</h2>
                <p className="leading-relaxed text-slate-700">{sec.text}</p>
                {sec.example && (
                  <div className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4 text-sm text-slate-800">
                    <span className="font-extrabold text-cyan-900">Nümunə: </span>
                    <span className="whitespace-pre-line">{sec.example}</span>
                  </div>
                )}
              </section>
            ))}
          </div>

          <section className="rounded-2xl border border-violet-200 bg-violet-50/70 p-5">
            <h3 className="text-base font-black text-violet-950">Yadda saxlanmalı əsas məqamlar</h3>
            <ul className="mt-3 space-y-2 text-sm font-medium text-slate-700">
              {activeLesson.keyPoints.map((kp, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                  <span>{kp}</span>
                </li>
              ))}
            </ul>
          </section>

          {activeLesson.practice.map((pq, pIdx) => {
            const chosen = practiceChoice[pIdx];
            return (
              <section key={pIdx} className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
                <p className="text-xs font-extrabold text-amber-800">Məşq tapşırığı</p>
                <p className="mt-1.5 font-bold text-slate-900">{pq.prompt}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {pq.options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPracticeChoice((prev) => ({ ...prev, [pIdx]: oIdx }))}
                      className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${
                        chosen === oIdx
                          ? oIdx === pq.correctIndex
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-rose-600 bg-rose-600 text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-violet-400'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && (
                  <p className={`mt-3 text-sm font-bold ${chosen === pq.correctIndex ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {chosen === pq.correctIndex ? pq.feedback : 'Yanlışdır, başqa variantı sına!'}
                  </p>
                )}
              </section>
            );
          })}

          <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-lg font-black text-slate-900">Dərs sonu qısa test</h3>
            {lessonQuiz.map((q, qIdx) => (
              <div key={q.id} className="space-y-2 border-b border-slate-100 pb-4 last:border-none">
                <p className="font-bold text-slate-800">{qIdx + 1}. {q.question}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = quizAnswers[q.id] === oIdx;
                    let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-violet-400';
                    if (quizSubmitted) {
                      if (oIdx === q.correctIndex) cls = 'border-emerald-600 bg-emerald-50 text-emerald-900';
                      else if (selected) cls = 'border-rose-600 bg-rose-50 text-rose-900';
                    } else if (selected) {
                      cls = 'border-violet-600 bg-violet-50 text-violet-900';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="text-xs font-semibold text-slate-600">İzah: {q.explanation}</p>
                )}
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={() => setQuizSubmitted(true)}
                  className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-black text-white hover:bg-violet-700"
                >
                  Cavabları yoxla
                </button>
              ) : (
                <p className="text-sm font-black text-violet-700 tabular-nums">
                  Nəticə: {correctCount} / {lessonQuiz.length} düzgün
                </p>
              )}

              <button
                type="button"
                onClick={() => completeLesson(activeLesson.id, activeLesson.xpReward)}
                className="rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-2.5 text-sm font-black text-white shadow-sm hover:opacity-95"
              >
                {isDone ? 'Dərs tamamlanıb' : `Dərsi tamamla (+${activeLesson.xpReward} XP)`}
              </button>
            </div>
          </section>
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900">İnformatika Dərsləri</h1>
          <p className="mt-1 text-slate-600">
            5 səviyyə üzrə 18 ətraflı dərs: izahlar, nümunələr, diaqramlar və mini-testlər.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mövzu axtar (məs. Python)..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm font-medium outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* Səviyyə filtrləri */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white/80 p-1.5 shadow-sm border border-violet-100 w-fit">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setSelectedLevel(lvl)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-extrabold transition ${
              selectedLevel === lvl
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lesson) => {
          const done = profile.completedLessons.includes(lesson.id);
          return (
            <div
              key={lesson.id}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <p className="text-xs font-bold text-slate-500">
                  {lesson.level} · {lesson.durationMinutes} dəq · +{lesson.xpReward} XP
                </p>
                <h2 className="mt-2 text-lg font-black text-slate-900">{lesson.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{lesson.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className={`text-xs font-extrabold ${done ? 'text-emerald-700' : 'text-slate-500'}`}>
                  {done ? 'Tamamlanıb' : 'Yeni dərs'}
                </span>
                <button
                  type="button"
                  onClick={() => openLesson(lesson)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-black text-white transition hover:bg-violet-700"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {done ? 'Təkrarla' : 'Dərsə başla'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
