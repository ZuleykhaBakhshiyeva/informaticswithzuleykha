import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Flame,
  Gamepad2,
  Laptop,
  Trophy,
  Zap,
} from 'lucide-react';
import { calcLevel, getToday, nextLevelXp, prevLevelXp, useApp } from '../context/AppContext';

const HERO_IMG = '/src/assets/images/hero_informatics_academy_1796240723788.jpg';

export const HomePage: React.FC = () => {
  const { profile, lessons, leaderboard, claimMission } = useApp();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const level = calcLevel(profile.xp);
  const currBase = prevLevelXp(level);
  const nextTarget = nextLevelXp(level);
  const pct = Math.min(100, Math.round(((profile.xp - currBase) / Math.max(1, nextTarget - currBase)) * 100));

  const today = getToday();
  const dailyMissionDone = profile.completedLessons.length >= 1;
  const dailyMissionClaimed = profile.claimedMissions.includes(`${today}:daily-home`);

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6">
      {/* Qarşılama (Hero) bölməsi */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-fuchsia-600 to-cyan-600 text-white shadow-xl">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center space-y-5 p-8 sm:p-12 lg:col-span-7">
            <p className="text-xs font-extrabold tracking-wide text-cyan-200">
              informaticswithzuleykha · Bütün yaşlar və səviyyələr üçün
            </p>
            <h1 className="text-3xl font-black leading-tight sm:text-5xl">
              İnformatikanı öyrən, oyna və qalib ol!
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-violet-100 sm:text-lg">
              Başlanğıcdan ekspertə qədər strukturlaşdırılmış dərslər, 8 interaktiv oyun, imtahan rejimi və gündəlik yarışlarla kompüter elmlərini əylənərək mənimsə.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/dersler"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-violet-700 shadow-md transition hover:bg-violet-50"
              >
                Dərslərə başla
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/oyunlar"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-white/35 bg-white/15 px-6 py-3.5 text-sm font-black text-white backdrop-blur transition hover:bg-white/25"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                Oyunları oyna
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] bg-violet-950/30 lg:col-span-5">
            {!heroImgFailed ? (
              <img
                src={HERO_IMG}
                alt="İnformatika öyrənmə platforması illüstrasiyası"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                <Laptop className="h-14 w-14 text-cyan-200" />
                <p className="text-sm font-bold text-violet-100">Kod · Alqoritm · İkilik Sistem · Süni İntellekt</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* İstifadəçi XP, Səviyyə və İrəliləyiş Paneli */}
      <section className="surface-card rounded-3xl p-6 shadow-sm sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="flex items-center gap-4 lg:col-span-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-3xl shadow-sm">
              {profile.avatar}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500">Şəxsi tərəqqi</p>
              <h2 className="text-xl font-black text-slate-900">{profile.username}</h2>
              <p className="text-xs font-bold text-violet-700 tabular-nums">
                Səviyyə {level} · {profile.xp} XP
              </p>
            </div>
          </div>

          <div className="space-y-2 lg:col-span-4">
            <div className="flex justify-between text-xs font-bold text-slate-600 tabular-nums">
              <span>Növbəti səviyyəyə qədər</span>
              <span>{profile.xp} / {nextTarget} XP</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-violet-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center lg:col-span-4">
            <div className="rounded-2xl bg-violet-50/80 p-3">
              <p className="text-lg font-black text-violet-900 tabular-nums">
                {profile.completedLessons.length}/{lessons.length}
              </p>
              <p className="text-xs font-semibold text-slate-600">Tamamlanan dərs</p>
            </div>
            <div className="rounded-2xl bg-pink-50/80 p-3">
              <p className="text-lg font-black text-pink-900 tabular-nums">{profile.badges.length}</p>
              <p className="text-xs font-semibold text-slate-600">Qazanılan nişan</p>
            </div>
            <div className="rounded-2xl bg-amber-50/80 p-3">
              <p className="flex items-center justify-center gap-1 text-lg font-black text-amber-800 tabular-nums">
                <Flame className="h-4 w-4 text-orange-500" aria-hidden="true" />
                {profile.streak}
              </p>
              <p className="text-xs font-semibold text-slate-600">Günlük ardıcıllıq</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sürətli Keçid Kartları */}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            to: '/dersler',
            title: 'İnteraktiv Dərslər',
            desc: '5 səviyyədə 18 mövzu, vizual diaqramlar, məşqlər və dərs sonu mini-testlər.',
            icon: BookOpen,
            gradient: 'from-violet-600 to-purple-600',
          },
          {
            to: '/oyunlar',
            title: '8 Öyrədici Oyun',
            desc: 'Yaddaş, Kompüter hissələri, İkilik kod, Alqoritm, Sürətli yazı və Kiber missiya.',
            icon: Gamepad2,
            gradient: 'from-pink-600 to-rose-500',
          },
          {
            to: '/testler',
            title: 'Testlər və İmtahan',
            desc: 'Mövzu və çətinlik filtrləri, taymer və 10 / 20 / 30 suallıq İmtahan rejimi.',
            icon: CheckSquare,
            gradient: 'from-blue-600 to-cyan-500',
          },
          {
            to: '/yarislar',
            title: 'Yarışlar və Turnirlər',
            desc: 'Gündəlik və həftəlik vaxt yarışlarında iştirak et, XP və sıralama qazan.',
            icon: Trophy,
            gradient: 'from-amber-500 to-orange-500',
          },
        ].map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="surface-card group flex flex-col justify-between rounded-3xl p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div>
              <div
                className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white`}
              >
                <card.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-black text-slate-900">{card.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{card.desc}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-violet-700">
              Bölməyə keç <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>

      {/* Günün Çəllənci + Reytinq Önbaxışı */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="surface-card flex flex-col justify-between rounded-3xl p-7 shadow-sm lg:col-span-7">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700">
              <Zap className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Günün tapşırığı
            </p>
            <h2 className="mt-2 text-2xl font-black text-slate-900">
              Hər gün bir addım irəli: 1 dərs bitir, +50 bonus XP qazan
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Gündəlik ardıcıllığını qorumaq üçün bu gün ən azı bir dərs tamamla və bonus XP mükafatını götür. Həmçinin Günün İldırım Çəlləncində sürətini yoxla.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={!dailyMissionDone || dailyMissionClaimed}
              onClick={() => claimMission('daily-home', 50)}
              className={`rounded-2xl px-5 py-3 text-sm font-black transition ${
                dailyMissionClaimed
                  ? 'bg-emerald-100 text-emerald-800'
                  : dailyMissionDone
                  ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow-sm hover:opacity-95'
                  : 'cursor-not-allowed bg-slate-100 text-slate-500'
              }`}
            >
              {dailyMissionClaimed
                ? 'Mükafat alındı (+50 XP)'
                : dailyMissionDone
                ? 'Mükafatı al (+50 XP)'
                : 'Əvvəlcə 1 dərs tamamla'}
            </button>
            <Link
              to="/yarislar"
              className="rounded-2xl border border-violet-200 bg-violet-50 px-5 py-3 text-sm font-black text-violet-700 transition hover:bg-violet-100"
            >
              Günün yarışına qoşul
            </Link>
          </div>
        </div>

        <div className="surface-card rounded-3xl p-7 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900">Reytinq Önbaxışı</h2>
            <Link to="/reytinq" className="text-xs font-extrabold text-violet-700 hover:underline">
              Tam cədvəl
            </Link>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {leaderboard.slice(0, 4).map((entry, index) => (
              <div key={entry.id} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="w-6 text-xs font-black text-slate-500 tabular-nums">#{index + 1}</span>
                  <span className="text-lg" aria-hidden="true">{entry.avatar}</span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{entry.username}</p>
                    <p className="text-[11px] font-semibold text-slate-500">
                      Sv. {calcLevel(entry.xp)} · {entry.isDemo ? 'Nümunə məlumat' : 'Sənin hesabın'}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-violet-700 tabular-nums">{entry.xp} XP</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
