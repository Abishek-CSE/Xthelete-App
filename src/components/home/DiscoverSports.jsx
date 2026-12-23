import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import SafeImage from '../ui/SafeImage';
import Reveal from '../shared/Reveal';
import { SPORTS } from '../../data/sports';
import { classNames } from '../../utils/formatters';

export default function DiscoverSports() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const displayed = expanded ? SPORTS : SPORTS.slice(0, 7);
  const activeSport = SPORTS[activeIdx] || SPORTS[0];

  return (
    <section className="bg-chalk py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Index · 12 Disciplines"
              title="Choose your"
              highlight="arena."
              subtitle="Hover or tap any discipline to preview active draws, community size, and upcoming tournaments."
            />
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="w-fit rounded-full border border-ink/20 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition hover:border-ink hover:bg-ink hover:text-chalk"
            >
              {expanded ? 'Show Top 7' : 'View All 12 Sports'}
            </button>
          </div>
        </Reveal>

        {/* Mobile Swipeable Snap Carousel */}
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 lg:hidden">
          {SPORTS.map((sport) => (
            <Link
              key={sport.id}
              to={`/tournaments?sport=${encodeURIComponent(sport.name)}`}
              className="group relative aspect-[4/5] w-[68vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-ink/10 bg-ink shadow-soft"
            >
              <SafeImage
                src={sport.image}
                alt={`${sport.name} tournaments`}
                fallbackLabel={sport.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-ink">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-cream">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F7B29F]">
                  {sport.tournaments} Events · {sport.players}
                </p>
                <p className="mt-0.5 font-serif text-3xl italic leading-none">{sport.name}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop Swiss Editorial Index + Sticky Preview */}
        <div className="mt-12 hidden items-start gap-10 lg:grid lg:grid-cols-12">
          {/* Interactive Editorial Index List */}
          <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-7">
            {displayed.map((sport, idx) => {
              const isActive = idx === activeIdx;
              return (
                <Link
                  key={sport.id}
                  to={`/tournaments?sport=${encodeURIComponent(sport.name)}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  className={classNames(
                    'group flex items-center justify-between gap-4 py-5 transition-all duration-300 ease-smooth sm:py-6',
                    isActive ? 'pl-2 sm:pl-4' : 'hover:pl-2 sm:hover:pl-4'
                  )}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="text-xs font-bold tabular-nums text-ink-muted">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <span
                        className={classNames(
                          'font-display text-2xl font-bold transition-colors duration-300 sm:text-4xl',
                          isActive ? 'text-track' : 'text-ink group-hover:text-track'
                        )}
                      >
                        {sport.name}
                      </span>
                      <p className="mt-0.5 text-xs text-ink-muted sm:hidden">
                        {sport.tournaments} tournaments · {sport.players} players
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden text-xs font-semibold uppercase tracking-wider text-ink-muted sm:inline-block tabular-nums">
                      {sport.tournaments} events
                    </span>
                    <span
                      className={classNames(
                        'flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ease-smooth',
                        isActive
                          ? 'rotate-45 border-track bg-track text-cream'
                          : 'border-ink/15 text-ink group-hover:border-track group-hover:bg-track group-hover:text-cream'
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Sticky Preview Card */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-cream p-3 shadow-editorial">
              <div className="relative aspect-[4/4] overflow-hidden rounded-[1.5rem] bg-ink">
                <SafeImage
                  key={activeSport.id}
                  src={activeSport.image}
                  alt={`${activeSport.name} arena preview`}
                  fallbackLabel={activeSport.name}
                  className="h-full w-full object-cover animate-fade-slide"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-cream">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F7B29F]">
                    {activeSport.players} Active Athletes
                  </p>
                  <p className="font-serif text-4xl italic leading-tight">{activeSport.name}</p>
                </div>
              </div>
              <div className="flex items-center justify-between px-3 py-4">
                <div>
                  <p className="text-xs font-semibold text-ink-muted">{activeSport.tagline}</p>
                  <p className="text-sm font-bold text-ink tabular-nums">
                    {activeSport.tournaments} verified tournaments
                  </p>
                </div>
                <Link
                  to={`/tournaments?sport=${encodeURIComponent(activeSport.name)}`}
                  className="rounded-full bg-ink px-4 py-2 text-xs font-bold text-chalk transition hover:bg-track"
                >
                  Explore →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
