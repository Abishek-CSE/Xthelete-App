import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Trophy } from 'lucide-react';

export default function FloatingWidgets() {
  return (
    <div className="hidden lg:block">
      <a
        href="https://wa.me/919150397122"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Xthlete on WhatsApp"
        className="fixed bottom-6 left-6 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-editorial-sm transition hover:-translate-y-0.5 hover:bg-[#15803D]"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
      </a>

      <Link
        to="/tournaments?status=Live"
        className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-white py-2 pl-2 pr-4 text-[#0B132B] shadow-editorial-sm transition hover:-translate-y-0.5 hover:shadow-editorial"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#FF3B5C] text-white">
          <Trophy className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-[#16A34A]" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16A34A] ring-2 ring-white" />
          </span>
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B132B]">
            Live Events
          </span>
          <span className="text-[10px] font-bold text-[#FF3B5C]">Enter now →</span>
        </span>
      </Link>
    </div>
  );
}
