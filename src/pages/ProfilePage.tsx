import React, { useState } from 'react';
import { Award, CheckCircle2, Flame, Info, RotateCcw } from 'lucide-react';
import {
  ALL_BADGES,
  AVATAR_OPTIONS,
  calcLevel,
  getToday,
  nextLevelXp,
  useApp,
} from '../context/AppContext';

export const ProfilePage: React.FC = () => {
  const {
    profile,
    lessons,
    updateProfileInfo,
    claimMission,
    resetLocalProgress,
  } = useApp();

  const [nameInput, setNameInput] = useState(profile.username);
  const [avatarInput, setAvatarInput] = useState(profile.avatar);

  const level = calcLevel(profile.xp);
  const today = getToday();

  const missions = [
    { id: 'm1', title: '1 dərs tamamla', done: profile.completedLessons.length >= 1, xp: 40 },
    { id: 'm2', title: '2 fərqli oyun oyna', done: profile.playedGames.length >= 2, xp: 50 },
    { id: 'm3', title: '1 test və ya imtahan bitir', done: profile.quizHistory.length >= 1, xp: 60 },
  ];

  const completedLessonTitles = lessons.filter((l) => profile.completedLessons.includes(l.id));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sol sütun: Profil tənzimləmələri və Auth statusu */}
        <div className="surface-card space-y-6 rounded-3xl p-6 shadow-sm lg:col-span-5">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-4xl shadow-sm">
              {profile.avatar}
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">{profile.username}</h1>
              <p className="text-sm font-bold text-violet-700 tabular-nums">
                Səviyyə {level} · {profile.xp} / {nextLevelXp(level)} XP
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs font-extrabold text-orange-600 tabular-nums">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" /> {profile.streak} günlük ardıcıllıq
              </p>
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-5">
            <label htmlFor="profile-username" className="block text-xs font-extrabold text-slate-600">
              İstifadəçi adı
            </label>
            <input
              id="profile-username"
              type="text"
              maxLength={28}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-bold outline-none focus:border-violet-500"
            />

            <p className="pt-1 text-xs font-extrabold text-slate-600">Avatar seç</p>
            <div className="flex flex-wrap gap-2">
              {AVATAR_OPTIONS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setAvatarInput(av)}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition ${
                    avatarInput === av ? 'border-violet-600 bg-violet-100' : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  {av}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => updateProfileInfo(nameInput, avatarInput)}
              className="w-full rounded-xl bg-violet-600 py-2.5 text-sm font-black text-white transition hover:bg-violet-700"
            >
              Profili yadda saxla
            </button>
          </div>

          {/* Arxa plan autentifikasiya məlumatı */}
          <div className="space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
            <div className="flex items-center gap-1.5 font-extrabold text-slate-900">
              <Info className="h-4 w-4 text-violet-600" aria-hidden="true" />
              Hesab və Sinxronizasiya haqqında
            </div>
            <p className="leading-relaxed">
              Hazırda bu platformada backend autentifikasiya xidməti (Firebase Auth / Supabase) qoşulmadığı üçün saxta giriş simulyasiyası yaradılmayıb. Bütün XP, dərslər, test nəticələriniz və nişanlarınız brauzerinizdə lokal olaraq yadda saxlanılır.
            </p>
            <p className="leading-relaxed text-slate-600">
              Cihazlararası qeydiyyat, giriş və çıxış üçün Firebase Authentication və Firestore qoşulması tələb olunur.
            </p>
            <button
              type="button"
              onClick={resetLocalProgress}
              className="mt-1 inline-flex items-center gap-1.5 font-bold text-rose-700 hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Lokal irəliləyişi sıfırla
            </button>
          </div>
        </div>

        {/* Sağ sütun: Missiyalar, Nişanlar, Dərslər və Test Tarixçəsi */}
        <div className="space-y-6 lg:col-span-7">
          <div className="surface-card rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-900">Gündəlik Missiyalar</h2>
            <div className="mt-4 space-y-3">
              {missions.map((m) => {
                const claimed = profile.claimedMissions.includes(`${today}:${m.id}`);
                return (
                  <div key={m.id} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white px-4 py-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{m.title}</p>
                      <p className="text-xs font-bold text-violet-700">Mükafat: +{m.xp} XP</p>
                    </div>
                    <button
                      type="button"
                      disabled={!m.done || claimed}
                      onClick={() => claimMission(m.id, m.xp)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-black ${
                        claimed
                          ? 'bg-emerald-100 text-emerald-800'
                          : m.done
                          ? 'bg-violet-600 text-white hover:bg-violet-700'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {claimed ? 'Alınıb' : m.done ? 'Mükafatı al' : 'Tamamlanmayıb'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="surface-card rounded-3xl p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xl font-black text-slate-900">
              <Award className="h-5 w-5 text-amber-500" aria-hidden="true" />
              Nailiyyət Nişanları ({profile.badges.length}/{ALL_BADGES.length})
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {ALL_BADGES.map((b) => {
                const unlocked = profile.badges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`flex items-center gap-3 rounded-2xl border p-3.5 ${
                      unlocked ? 'border-amber-200 bg-amber-50/70' : 'border-slate-100 bg-slate-50 opacity-60'
                    }`}
                  >
                    <span className="text-2xl" aria-hidden="true">{b.icon}</span>
                    <div>
                      <p className="text-sm font-black text-slate-900">{b.name}</p>
                      <p className="text-xs text-slate-600">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="surface-card rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-black text-slate-900 tabular-nums">
              Öyrənmə İrəliləyişi ({profile.completedLessons.length}/{lessons.length} dərs)
            </h2>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-violet-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500"
                style={{ width: `${Math.round((profile.completedLessons.length / Math.max(1, lessons.length)) * 100)}%` }}
              />
            </div>

            {completedLessonTitles.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-extrabold text-slate-500">Tamamlanan dərslər</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {completedLessonTitles.map((l) => l.title).join(' · ')}
                </p>
              </div>
            )}

            <h3 className="mt-5 text-sm font-black text-slate-800">Son Test Nəticələri</h3>
            {profile.quizHistory.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">Hələ test və ya imtahan tamamlanmayıb.</p>
            ) : (
              <div className="mt-2 space-y-2">
                {profile.quizHistory.slice(0, 6).map((qh) => (
                  <div key={qh.id} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-xs font-bold">
                    <span className="flex items-center gap-1.5 text-slate-800">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      {qh.title}
                    </span>
                    <span className="font-mono text-violet-700 tabular-nums">
                      {qh.score}/{qh.total} · +{qh.xpEarned} XP
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
