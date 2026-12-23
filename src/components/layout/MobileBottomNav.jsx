import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Home, Menu, Radio, Trophy } from 'lucide-react';
import { classNames } from '../../utils/formatters';

export default function MobileBottomNav({ onOpenMore }) {
  const linkClass = ({ isActive }) =>
    classNames(
      'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold transition-colors',
      isActive ? 'text-[#FF3B5C]' : 'text-[#64748B] hover:text-[#0B132B]'
    );

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_-12px_rgba(11,19,43,0.18)] lg:hidden"
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-between px-2">
        <NavLink to="/" end className={linkClass}>
          <Home className="h-5 w-5" />
          <span>Home</span>
        </NavLink>

        <NavLink to="/tournaments" className={linkClass}>
          <Compass className="h-5 w-5" />
          <span>Events</span>
        </NavLink>

        {/* Sleek Raised Live Score Button */}
        <Link
          to="/scorecard"
          aria-label="Open live score card"
          className="relative -mt-6 flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#FF3B5C] to-[#E11D48] text-white shadow-track transition-transform active:scale-95"
        >
          <Radio className="h-5 w-5" />
          <span className="mt-0.5 text-[8px] font-extrabold uppercase tracking-wider">Live</span>
        </Link>

        <NavLink to="/rankings" className={linkClass}>
          <Trophy className="h-5 w-5" />
          <span>Ranks</span>
        </NavLink>

        <button
          type="button"
          onClick={onOpenMore}
          aria-label="Open full menu"
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-bold text-[#64748B] transition-colors hover:text-[#0B132B]"
        >
          <Menu className="h-5 w-5" />
          <span>Menu</span>
        </button>
      </div>
    </nav>
  );
}
