import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWidgets from './components/layout/FloatingWidgets';
import AuthModal from './components/layout/AuthModal';
import Toast from './components/ui/Toast';
import ScrollToTop from './components/shared/ScrollToTop';
import ScrollProgress from './components/shared/ScrollProgress';

import HomePage from './pages/HomePage';
import TournamentsPage from './pages/TournamentsPage';
import RankingsPage from './pages/RankingsPage';
import OrganizersPage from './pages/OrganizersPage';
import NewsPage from './pages/NewsPage';
import ScoreCardPage from './pages/ScoreCardPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-chalk text-ink">
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tournaments" element={<TournamentsPage />} />
          <Route path="/rankings" element={<RankingsPage />} />
          <Route path="/xthletes" element={<RankingsPage />} />
          <Route path="/organizers" element={<OrganizersPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/scorecard" element={<ScoreCardPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/founders" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingWidgets />
      <AuthModal />
      <Toast />
    </div>
  );
}
