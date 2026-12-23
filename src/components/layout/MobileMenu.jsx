import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronRight, MessageCircle, Search, User, X } from 'lucide-react';
import BrandLogo from '../shared/BrandLogo';
import { classNames } from '../../utils/formatters';

export default function MobileMenu({
  isOpen,
  onClose,
  links,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  onOpenAuth,
  user,
  onLogout,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="flex h-full w-full flex-col overflow-hidden text-white animate-fade-slide"
        style={{ backgroundColor: '#0B132B' }}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0B132B] px-5 py-4 speed-stripes">
          <Link to="/" onClick={onClose}>
            <BrandLogo dark />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition active:scale-95 hover:bg-[#FF3B5C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-5 pt-5">
          <form
            onSubmit={(e) => {
              onSearchSubmit(e);
              onClose();
            }}
            className="relative"
          >
            <label htmlFor="mobile-nav-search" className="sr-only">
              Search tournaments or athletes
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              id="mobile-nav-search"
              name="q"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tournaments or @athlete…"
              className="w-full rounded-2xl bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#0B132B] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#FF3B5C]"
            />
          </form>
        </div>

        <nav className="mt-5 flex flex-1 flex-col gap-1.5 overflow-y-auto px-5">
          {links.map((link, idx) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                classNames(
                  'flex items-center justify-between rounded-2xl px-4 py-3.5 transition-colors',
                  isActive
                    ? 'bg-[#1D4ED8] text-white font-bold'
                    : 'bg-[#131E3A] text-white/90 hover:bg-[#1E2B4D]'
                )
              }
            >
              <div className="flex items-center gap-3.5">
                <span className="font-serif text-lg font-extrabold italic text-[#FFB703]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-lg font-bold">{link.label}</span>
              </div>
              <ChevronRight className="h-5 w-5 opacity-70" />
            </NavLink>
          ))}
        </nav>

        <div
          className="space-y-3 border-t border-white/10 px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
          style={{ backgroundColor: '#131E3A' }}
        >
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to="/contact"
              onClick={onClose}
              className="flex items-center justify-center rounded-2xl bg-white/10 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
            >
              Contact Support
            </Link>
            <a
              href="https://wa.me/919150397122"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#16A34A] py-2.5 text-xs font-bold text-white transition hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          {user ? (
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#0B132B] p-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF3B5C] text-xs font-bold text-white">
                  {user.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{user.name}</p>
                  <p className="text-xs text-white/60">{user.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="text-xs font-bold text-[#FF3B5C]"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth('signup');
                }}
                className="rounded-2xl bg-[#FF3B5C] py-3 text-sm font-bold text-white shadow-track transition active:scale-95"
              >
                Join Free
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAuth('login');
                }}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-white py-3 text-sm font-bold text-[#0B132B] transition active:scale-95"
              >
                <User className="h-4 w-4" />
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
