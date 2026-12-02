import React, { useState } from 'react';
import { Cpu, ShieldCheck } from 'lucide-react';
import { DiagramType } from '../types';

const HARDWARE_IMG = '/src/assets/images/lesson_hardware_diagram_1796240723811.jpg';
const AI_CYBER_IMG = '/src/assets/images/lesson_ai_cyber_1796240724084.jpg';

const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

export const LessonDiagram: React.FC<{ type: DiagramType }> = ({ type }) => {
  const [bits, setBits] = useState<number[]>([0, 0, 1, 0, 1, 0, 1, 0]);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleBit = (index: number) => {
    setBits((prev) => prev.map((b, i) => (i === index ? (b === 0 ? 1 : 0) : b)));
  };

  const decimalValue = bits.reduce((sum, b, i) => sum + b * WEIGHTS[i], 0);

  if (type === 'binary' || type === 'numbers') {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-indigo-950 via-violet-950 to-slate-900 p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-bold text-cyan-300">
            İnteraktiv 8-Bit İkilik Çevirici (Bitlərə klikləyərək yoxla)
          </p>
          <span className="font-mono text-sm font-bold text-pink-300 tabular-nums">
            {bits.join('')}₂ = {decimalValue}₁₀
          </span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {WEIGHTS.map((w, idx) => (
            <button
              key={w}
              type="button"
              onClick={() => toggleBit(idx)}
              className={`flex flex-col items-center rounded-xl border py-2.5 transition ${
                bits[idx] === 1
                  ? 'border-pink-400 bg-gradient-to-b from-fuchsia-600 to-violet-600 text-white shadow'
                  : 'border-indigo-700 bg-indigo-900/60 text-indigo-200 hover:bg-indigo-800'
              }`}
            >
              <span className="font-mono text-lg font-bold tabular-nums">{bits[idx]}</span>
              <span className="mt-0.5 font-mono text-[11px] text-cyan-200 tabular-nums">{w}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'hardware' || type === 'software' || type === 'os') {
    return (
      <div className="overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-cyan-50">
        {!imgFailed ? (
          <img
            src={HARDWARE_IMG}
            alt="Kompüterin əsas aparat komponentləri diaqramı"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-56 w-full object-cover sm:h-72"
          />
        ) : (
          <div className="flex h-56 flex-col items-center justify-center gap-2 p-6 text-violet-800">
            <Cpu className="h-10 w-10" />
            <p className="text-sm font-bold">Aparat və Sistem Arxitekturası</p>
          </div>
        )}
        <div className="grid grid-cols-3 divide-x divide-violet-200 border-t border-violet-200 bg-white/90 text-center text-xs font-bold text-slate-700">
          <div className="p-3">Giriş: Klaviatura, Siçan</div>
          <div className="p-3 text-violet-700">Emal: CPU + RAM + Anakart</div>
          <div className="p-3">Çıxış: Monitor, Printer</div>
        </div>
      </div>
    );
  }

  if (type === 'cyber' || type === 'ai') {
    return (
      <div className="overflow-hidden rounded-2xl border border-violet-200 bg-gradient-to-br from-fuchsia-50 to-cyan-50">
        {!imgFailed ? (
          <img
            src={AI_CYBER_IMG}
            alt="Süni intellekt neyron şəbəkəsi və kibertəhlükəsizlik qalxanı"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-56 w-full object-cover sm:h-72"
          />
        ) : (
          <div className="flex h-56 flex-col items-center justify-center gap-2 p-6 text-violet-800">
            <ShieldCheck className="h-10 w-10" />
            <p className="text-sm font-bold">Kibertəhlükəsizlik və Süni İntellekt</p>
          </div>
        )}
        <div className="border-t border-violet-200 bg-white/90 px-4 py-2.5 text-center text-xs font-bold text-slate-600">
          Verilənlər axını · Neyron qatları · Şifrəli qoruma (HTTPS / 2FA)
        </div>
      </div>
    );
  }

  if (type === 'flowchart' || type === 'algorithm') {
    return (
      <svg
        viewBox="0 0 460 140"
        className="w-full rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 via-white to-cyan-50 p-3"
        role="img"
        aria-label="Alqoritm blok-sxemi nümunəsi"
      >
        <rect x="14" y="50" width="76" height="38" rx="19" fill="#7c3aed" />
        <text x="52" y="73" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Başla</text>
        <line x1="90" y1="69" x2="122" y2="69" stroke="#64748b" strokeWidth="2" />
        <polygon points="175,34 228,69 175,104 122,69" fill="#db2777" />
        <text x="175" y="73" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">X &gt; 0?</text>
        <line x1="228" y1="69" x2="268" y2="69" stroke="#059669" strokeWidth="2" />
        <text x="247" y="60" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="700">Hə</text>
        <rect x="268" y="48" width="96" height="42" rx="8" fill="#0891b2" />
        <text x="316" y="73" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Müsbətdir</text>
        <line x1="364" y1="69" x2="388" y2="69" stroke="#64748b" strokeWidth="2" />
        <rect x="388" y="50" width="60" height="38" rx="19" fill="#334155" />
        <text x="418" y="73" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Son</text>
      </svg>
    );
  }

  if (type === 'excel') {
    return (
      <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-white">
        <div className="grid grid-cols-4 bg-emerald-600 text-center text-xs font-bold text-white">
          <div className="p-2">Xana</div>
          <div className="p-2">A (Qiymət 1)</div>
          <div className="p-2">B (Qiymət 2)</div>
          <div className="p-2">C (=SUM)</div>
        </div>
        <div className="grid grid-cols-4 divide-x divide-slate-200 border-t border-slate-200 text-center font-mono text-xs tabular-nums">
          <div className="bg-slate-50 p-2.5 font-bold text-slate-600">Sətir 1</div>
          <div className="p-2.5">45</div>
          <div className="p-2.5">50</div>
          <div className="bg-emerald-50 p-2.5 font-bold text-emerald-700">=SUM(A1:B1) → 95</div>
        </div>
      </div>
    );
  }

  if (type === 'python' || type === 'programming' || type === 'web') {
    const snippet =
      type === 'web'
        ? '<h1>Salam, Dünya!</h1>\n<style> h1 { color: #7c3aed; } </style>'
        : 'ad = "Züleyxa"\nfor i in range(3):\n    print("Salam,", ad)';
    return (
      <pre className="overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-cyan-300 sm:text-sm">
        <code>{snippet}</code>
      </pre>
    );
  }

  return (
    <svg
      viewBox="0 0 460 120"
      className="w-full rounded-2xl bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 p-3 text-white"
      role="img"
      aria-label="İnformasiya prosesi sxemi"
    >
      <circle cx="72" cy="60" r="32" fill="rgba(255,255,255,0.18)" />
      <text x="72" y="64" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Qəbul</text>
      <line x1="108" y1="60" x2="165" y2="60" stroke="#fff" strokeWidth="2.5" strokeDasharray="4 4" />
      <rect x="168" y="28" width="124" height="64" rx="14" fill="rgba(255,255,255,0.22)" />
      <text x="230" y="58" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Saxlama və Emal</text>
      <text x="230" y="75" textAnchor="middle" fill="#fde68a" fontSize="11">Rəqəmsal Məntiq</text>
      <line x1="295" y1="60" x2="352" y2="60" stroke="#fff" strokeWidth="2.5" strokeDasharray="4 4" />
      <circle cx="388" cy="60" r="32" fill="rgba(255,255,255,0.18)" />
      <text x="388" y="64" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Ötürmə</text>
    </svg>
  );
};
