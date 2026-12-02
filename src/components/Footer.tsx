import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-violet-100 bg-white/85 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-base font-black text-slate-900">informaticswithzuleykha</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            İnformatikanı sıfırdan ekspert səviyyəsinə qədər oyunlar, interaktiv dərslər, testlər və yarışlarla öyrədən müasir təhsil platforması.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-extrabold text-slate-900">Bölmələr</h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold text-slate-600">
            <li><Link to="/dersler" className="hover:text-violet-700">Dərslər</Link></li>
            <li><Link to="/oyunlar" className="hover:text-violet-700">Oyunlar</Link></li>
            <li><Link to="/testler" className="hover:text-violet-700">Testlər və İmtahan</Link></li>
            <li><Link to="/yarislar" className="hover:text-violet-700">Yarışlar</Link></li>
            <li><Link to="/reytinq" className="hover:text-violet-700">Reytinq Cədvəli</Link></li>
            <li><Link to="/profil" className="hover:text-violet-700">Şəxsi Profil</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-extrabold text-slate-900">Platforma və Təhlükəsizlik</h4>
          <p className="mt-3 text-sm text-slate-600">
            Bütün yaş qrupları və siniflər üçün əlçatan, oyunlaşdırılmış informatika öyrənmə mühiti.
          </p>
          <Link
            to="/admin"
            className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
          >
            <Shield className="h-3.5 w-3.5 text-violet-600" aria-hidden="true" />
            Admin Paneli
          </Link>
        </div>
      </div>
      <div className="border-t border-violet-100 py-4 text-center text-xs font-semibold text-slate-500">
        © {new Date().getFullYear()} informaticswithzuleykha — İnformatikanı öyrən, oyna və qalib ol!
      </div>
    </footer>
  );
};
