import React, { useState } from 'react';
import { Award, Info } from 'lucide-react';
import { calcLevel, useApp } from '../context/AppContext';

export const LeaderboardPage: React.FC = () => {
  const { leaderboard } = useApp();
  const [tab, setTab] = useState<'all' | 'weekly'>('all');

  const sorted = [...leaderboard].sort((a, b) => (tab === 'weekly' ? b.weeklyXp - a.weeklyXp : b.xp - a.xp));

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex items-center gap-2 text-3xl font-black text-slate-900">
            <Award className="h-7 w-7 text-amber-500" aria-hidden="true" />
            Reytinq Cədvəli
          </h1>
          <p className="mt-1 text-slate-600">Həftəlik və ümumi XP sıralaması.</p>
        </div>

        <div className="flex rounded-xl border border-violet-100 bg-white p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-black transition ${
              tab === 'all' ? 'bg-violet-600 text-white' : 'text-slate-600 hover:text-violet-700'
            }`}
          >
            Ümumi Reytinq
          </button>
          <button
            type="button"
            onClick={() => setTab('weekly')}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-black transition ${
              tab === 'weekly' ? 'bg-violet-600 text-white' : 'text-slate-600 hover:text-violet-700'
            }`}
          >
            Həftəlik Reytinq
          </button>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-cyan-200 bg-cyan-50/80 p-4 text-xs font-semibold text-cyan-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
        <span>
          Sənin xalın real olaraq bu cihazda qazandığın XP-dir. "(Nümunə)" olaraq işarələnmiş iştirakçılar isə cədvəli göstərmək üçün nümunə məlumatlardır; paylaşılan verilənlər bazası (Firebase/Supabase) qoşulduqda bütün real istifadəçilərin məlumatları göstəriləcək.
        </span>
      </div>

      <div className="surface-card overflow-hidden rounded-3xl shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-violet-50/80 text-xs font-extrabold text-violet-900">
              <tr>
                <th className="px-5 py-3.5">Sıra</th>
                <th className="px-5 py-3.5">İstifadəçi</th>
                <th className="px-5 py-3.5">Səviyyə</th>
                <th className="px-5 py-3.5">Mənbə</th>
                <th className="px-5 py-3.5 text-right">{tab === 'weekly' ? 'Həftəlik XP' : 'Ümumi XP'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {sorted.map((entry, idx) => {
                const points = tab === 'weekly' ? entry.weeklyXp : entry.xp;
                return (
                  <tr key={entry.id} className={!entry.isDemo ? 'bg-violet-50/40' : 'hover:bg-slate-50/60'}>
                    <td className="px-5 py-3.5 font-mono font-black text-slate-700 tabular-nums">#{idx + 1}</td>
                    <td className="px-5 py-3.5 font-bold text-slate-900">
                      <span className="mr-2 text-lg" aria-hidden="true">{entry.avatar}</span>
                      {entry.username}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-violet-700 tabular-nums">Sv. {calcLevel(entry.xp)}</td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-slate-500">
                      {entry.isDemo ? 'Nümunə data' : 'Sənin irəliləyişin'}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-fuchsia-700 tabular-nums">
                      {points} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
