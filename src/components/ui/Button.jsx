import React from 'react';
import { Link } from 'react-router-dom';
import { classNames } from '../../utils/formatters';

const VARIANTS = {
  primary:
    'bg-[#FF3B5C] text-white hover:bg-[#E11D48] shadow-track font-bold',
  dark:
    'bg-[#0B132B] text-white hover:bg-[#1E2B4D] shadow-editorial-sm font-bold',
  forest:
    'bg-[#1D4ED8] text-white hover:bg-[#1E3A8A] shadow-editorial-sm font-bold',
  outline:
    'border border-[#CBD5E1] bg-white text-[#0B132B] hover:border-[#0B132B] hover:bg-[#0B132B] hover:text-white font-semibold',
  'outline-light':
    'border border-white/35 bg-transparent text-white hover:bg-white hover:text-[#0B132B] font-semibold',
  ember:
    'bg-[#FFB703] text-[#0B132B] hover:bg-[#F59E0B] font-bold',
  ghost:
    'text-[#1E293B] hover:bg-[#E2E8F0] font-semibold',
  'ghost-light':
    'text-white/90 hover:bg-white/10 font-semibold',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs sm:text-[13px] rounded-full gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-full gap-2',
  lg: 'px-7 py-3.5 text-sm sm:text-[15px] rounded-full gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  href,
  type = 'button',
  ...props
}) {
  const classes = classNames(
    'inline-flex items-center justify-center whitespace-nowrap transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B5C]/50 disabled:opacity-45 disabled:cursor-not-allowed',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
