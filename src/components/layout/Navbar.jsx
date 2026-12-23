import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, User } from 'lucide-react';
import BrandLogo from '../shared/BrandLogo';
import MobileMenu from './MobileMenu';
import MobileBottomNav from './MobileBottomNav';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useApp } from '../../context/AppContext';
import { classNames } from '../../utils/formatters';

const NAV_LINKS = [
  { label: 'Tournaments', to: '/tournaments' },
  { label: 'Rankings', to: '/rankings' },
  { label: 'Organizers', to: '/organizers' },
  { label: 'News', to: '/news' },
  { label: 'Score Card', to: '/scorecard' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const scrollY = useScrollPosition();
  const navigate = useNavigate();
  const { openAuth, user, logout } = useApp();

  const scrolled = scrollY > 12;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) {
      navigate('/tournaments');
    } else if (q.startsWith('@')) {
      navigate(`/rankings?q=${encodeURIComponent(q)}`);
    } else {
      navigate(`/tournaments?q=${encodeURIComponent(q)}`);
    }
    setSearchOpen(false);
  };

  return (
    <>
      <header
        className={classNames(
          'fixed inset-x-0 top-0 z-40 transition-shadow duration-200',
          'bg-[#0B132B] text-white lg:border-b lg:border-[#E2E8F0] lg:bg-white lg:text-[#0B132B]',
          scrolled && 'lg:shadow-editorial-sm'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <Link
            to="/"
            className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B5C]"
          >
            <span className="lg:hidden">
              <BrandLogo dark />
            </span>
            <span className="hidden lg:inline-flex">
              <BrandLogo />
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  classNames(
                    'rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap',
                    isActive
                      ? 'bg-[#0B132B] text-white'
                      : 'text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0B132B]'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex shrink-0">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="relative flex items-center">
                <label htmlFor="desktop-header-search" className="sr-only">
                  Search tournaments or athletes
                </label>
                <input
                  id="desktop-header-search"
                  autoFocus
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                  placeholder="Search events or @athlete…"
                  className="w-52 rounded-full border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-4 pr-9 text-xs font-medium text-[#0B132B] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white focus:outline-none"
                />
                <Search className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-[#64748B]" />
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F1F5F9] text-[#0B132B] transition hover:bg-[#E2E8F0]"
              >
                <Search className="h-4 w-4" />
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2 rounded-full bg-[#F1F5F9] py-1 pl-1 pr-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1D4ED8] text-[11px] font-bold text-white">
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
                <span className="text-xs font-bold text-[#0B132B]">{user.name.split(' ')[0]}</span>
                <button
                  type="button"
                  onClick={logout}
                  className="ml-1 text-[11px] font-bold text-[#FF3B5C]"
                >
                  Out
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuth('login')}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-semibold text-[#1E293B] transition hover:bg-[#F1F5F9]"
                >
                  <User className="h-3.5 w-3.5" />
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => openAuth('signup')}
                  className="rounded-full bg-[#FF3B5C] px-5 py-2.5 text-[13px] font-bold text-white shadow-track transition hover:bg-[#E11D48] active:scale-95"
                >
                  Join Free
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => openAuth('signup')}
              className="rounded-full bg-[#FF3B5C] px-3.5 py-1.5 text-xs font-bold text-white shadow-track active:scale-95"
            >
              {user ? user.name.split(' ')[0] : 'Join'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileBottomNav onOpenMore={() => setMobileOpen(true)} />

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onOpenAuth={openAuth}
        user={user}
        onLogout={logout}
      />
    </>
  );
}
