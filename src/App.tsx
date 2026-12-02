import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LessonsPage } from './pages/LessonsPage';
import { GamesPage } from './pages/GamesPage';
import { QuizzesPage } from './pages/QuizzesPage';
import { CompetitionsPage } from './pages/CompetitionsPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';

const AppShell: React.FC = () => {
  const { toast, clearToast } = useApp();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-xl"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={clearToast}
            className="rounded-lg bg-white/15 px-2 py-0.5 text-xs hover:bg-white/25"
          >
            Bağla
          </button>
        </div>
      )}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dersler" element={<LessonsPage />} />
          <Route path="/oyunlar" element={<GamesPage />} />
          <Route path="/testler" element={<QuizzesPage />} />
          <Route path="/yarislar" element={<CompetitionsPage />} />
          <Route path="/reytinq" element={<LeaderboardPage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </AppProvider>
  );
}
