import React from 'react';
import { classNames } from '../../utils/formatters';

export default function BrandLogo({ dark = false, className = '' }) {
  return (
    <span className={classNames('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="18" fill={dark ? '#FF3B5C' : '#0B132B'} />
        <path
          d="M17 17H28.5L32 26L35.5 17H47L37.5 32L47.5 47H36L32 37.8L28 47H16.5L26.5 32L17 17Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className={classNames(
          'font-serif text-[1.65rem] font-extrabold italic uppercase tracking-wide leading-none',
          dark ? 'text-white' : 'text-[#0B132B]'
        )}
      >
        XTHLETE
      </span>
    </span>
  );
}
