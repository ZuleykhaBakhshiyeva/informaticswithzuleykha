import React from 'react';
import { Database, Lock, ShieldCheck } from 'lucide-react';

export const AdminPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="surface-card space-y-6 rounded-3xl border border-rose-200 p-8 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900">Admin Paneli Qorunur</h1>
            <p className="text-sm font-semibold text-slate-600">
              İcazəsiz girişin qarşısını almaq üçün bu bölmə backend autentifikasiyası tələb edir.
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-slate-700">
          Təhlükəsizlik qaydalarına əsasən frontend kodunda heç bir admin şifrəsi və ya saxta giriş mexanizmi yerləşdirilməyib. Dərslərin, sualların, oyunların, yarışların və istifadəçilərin idarə edilməsi üçün real server-tərəfli autentifikasiya və rol yoxlanışı (RBAC) qoşulmalıdır.
        </p>

        <div className="rounded-2xl bg-slate-900 p-5 text-xs leading-relaxed text-slate-200">
          <p className="flex items-center gap-1.5 font-extrabold text-cyan-300">
            <Database className="h-4 w-4" aria-hidden="true" />
            Admin Panelini aktivləşdirmək üçün qoşulma addımları:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-4">
            <li>Layihəyə Firebase (Authentication + Firestore) və ya Supabase qoşun.</li>
            <li>İstifadəçilər kolleksiyasında və ya xüsusi <code>admins</code> kolleksiyasında yalnız server/təhlükəsizlik qaydaları tərəfindən idarə olunan admin rolu yaradın.</li>
            <li>Firestore Security Rules (və ya Supabase RLS) vasitəsilə <code>lessons</code>, <code>questions</code>, <code>competitions</code> və <code>users</code> üzərində yazma icazəsini yalnız təsdiqlənmiş admin hesabına məhdudlaşdırın.</li>
          </ol>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-xs font-bold text-emerald-900">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          <span>Hazırda bütün tədris məzmunu, testlər, oyunlar və lokal irəliləyiş tələbələr üçün tam işlək vəziyyətdədir.</span>
        </div>
      </div>
    </div>
  );
};
