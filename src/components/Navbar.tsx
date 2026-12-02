import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Sparkles, X } from 'lucide-react';
import { calcLevel, useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Ana səhifə' },
  { to: '/dersler', label: 'Dərslər' },
  { to: '/oyunlar', label: 'Oyunlar' },
  { to: '/testler', label: 'Testlər' },
  { to: '/yarislar', label: 'Yarışlar' },
  { to: '/reytinq', label: 'Reytinq' },
  { to: '/profil', label: 'Profil' },
];

export const Navbar: React.FC = () => {
  const { profile } = useApp();
  const [open, setOpen] = useState(false);
  const level = calcLevel(profile.xp);

  return (
    <header className="sticky top-0 z-50 border-b border-violet-100/90 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-500 text-white shadow-sm">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 bg-clip-text text-base font-black tracking-tight text-transparent sm:text-lg">
            informaticswithzuleykha
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Əsas naviqasiya">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  isActive
                    ? 'border-violet-600 text-violet-700'
                    : 'border-transparent text-slate-600 hover:border-violet-200 hover:text-violet-700'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/profil"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 tabular-nums"
          >
            <span aria-hidden="true">{profile.avatar}</span>
            <span>Sv. {level} · {profile.xp} XP</span>
          </Link>

          <button
            type="button"
            aria-label={open ? 'Menyunu bağla' : 'Menyunu aç'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobil naviqasiya"
          className="border-t border-violet-100 bg-white px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-bold ${
                    isActive
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-violet-50'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-bold ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`
              }
            >
              Admin Paneli
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
};
