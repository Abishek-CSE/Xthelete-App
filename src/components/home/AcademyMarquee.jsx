import React from 'react';
import { PARTNER_ACADEMIES } from '../../data/sports';

export default function AcademyMarquee() {
  const items = [...PARTNER_ACADEMIES, ...PARTNER_ACADEMIES];

  return (
    <section className="overflow-hidden bg-forest py-4 text-cream" aria-label="Partner academies">
      <div className="mask-fade-x overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee-slow items-center gap-10">
          {items.map((name, idx) => (
            <span
              key={`${name}-${idx}`}
              className="inline-flex items-center gap-10 whitespace-nowrap font-serif text-xl italic tracking-wide text-cream/90 sm:text-2xl"
            >
              {name}
              <span className="h-1.5 w-1.5 rounded-full bg-track" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
