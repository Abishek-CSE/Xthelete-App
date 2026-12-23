import React from 'react';
import { classNames } from '../../utils/formatters';

const TONES = {
  volt: 'bg-[#FF3B5C] text-white border-[#FF3B5C]',
  'volt-soft': 'bg-[#FFE4E9] text-[#E11D48] border-[#FECDD6]',
  track: 'bg-[#FF3B5C] text-white border-[#FF3B5C]',
  forest: 'bg-[#1D4ED8] text-white border-[#1D4ED8]',
  'forest-soft': 'bg-[#DBEAFE] text-[#1D4ED8] border-[#BFDBFE]',
  dark: 'bg-[#0B132B] text-white border-[#0B132B]',
  live: 'bg-[#FF3B5C] text-white border-[#FF3B5C]',
  ember: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]',
  emerald: 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]',
  slate: 'bg-[#E2E8F0] text-[#1E293B] border-[#CBD5E1]',
  glass: 'bg-white text-[#0B132B] border-white',
};

export default function Badge({ children, tone = 'slate', className = '', dot = false }) {
  return (
    <span
      className={classNames(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]',
        TONES[tone],
        className
      )}
    >
      {dot && (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-current opacity-80" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}
