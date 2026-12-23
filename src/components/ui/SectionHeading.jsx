import React from 'react';
import { classNames } from '../../utils/formatters';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignment =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={classNames('flex max-w-2xl flex-col gap-3', alignment, className)}>
      {eyebrow && (
        <span
          className={classNames(
            'inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]',
            dark ? 'bg-white/10 text-[#FFB703]' : 'bg-[#DBEAFE] text-[#1D4ED8]'
          )}
        >
          <span
            className={classNames(
              'h-1.5 w-1.5 rounded-full',
              dark ? 'bg-[#FFB703]' : 'bg-[#FF3B5C]'
            )}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={classNames(
          'font-display text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl',
          dark ? 'text-white' : 'text-[#0B132B]'
        )}
      >
        {title}{' '}
        {highlight && (
          <span className={dark ? 'text-[#FFB703]' : 'text-[#FF3B5C]'}>{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className={classNames('text-sm leading-relaxed sm:text-base', dark ? 'text-white/75' : 'text-[#64748B]')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
