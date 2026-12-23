import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, TrendingUp } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import Reveal from '../shared/Reveal';
import { ATHLETE_RANKINGS } from '../../data/rankings';
import { classNames } from '../../utils/formatters';

const PREVIEW_SPORTS = ['All', 'Badminton', 'Football', 'Cricket', 'Pickleball'];

export default function RankingsPreview({ onSelectAthlete }) {
  const [sport, setSport] = useState('All');

  const rows = ATHLETE_RANKINGS.filter((a) => sport === 'All' || a.sport === sport)
    .sort((a, b) => b.points - a.points)
    .slice(0, 5);

  return (
    <section className="bg-gradient-to-br from-[#0B132B] via-[#131E3A] to-[#1D4ED8] py-20 text-white speed-stripes sm:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Leaderboard"
              title="Top ranked"
              highlight="athletes."
              subtitle="Click any competitor to open their verified Xthlete dossier with recent tournament results and sponsor badge."
              dark
            />
            <Button to="/rankings" variant="ember" size="md" className="w-fit shrink-0">
              Full Leaderboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
          {PREVIEW_SPORTS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSport(item)}
              className={classNames(
                'shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition',
                sport === item
                  ? 'bg-[#FFB703] text-[#0B132B] shadow-md'
                  : 'bg-white/10 text-white/85 hover:bg-white/20'
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 divide-y divide-white/10 overflow-hidden rounded-3xl bg-[#0B132B] shadow-2xl">
          {rows.map((athlete, idx) => (
            <button
              key={athlete.id}
              type="button"
              onClick={() => onSelectAthlete(athlete)}
              className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#131E3A] sm:px-7 sm:py-5"
            >
              <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                <span
                  className={classNames(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-xl font-extrabold tabular-nums',
                    idx === 0
                      ? 'bg-[#FFB703] text-[#0B132B]'
                      : idx === 1
                      ? 'bg-[#CBD5E1] text-[#0B132B]'
                      : 'bg-white/10 text-white'
                  )}
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 truncate font-display text-base font-bold text-white sm:text-lg">
                    {athlete.name}
                    {athlete.verified && <ShieldCheck className="h-4 w-4 shrink-0 text-[#FFB703]" />}
                  </p>
                  <p className="truncate text-xs text-white/65">
                    {athlete.sport} · {athlete.city} · {athlete.academy}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-6">
                <span className="hidden text-xs font-semibold text-white/70 tabular-nums md:inline-block">
                  {athlete.wins}W–{athlete.losses}L · {athlete.streak}
                </span>
                <div className="flex items-center gap-1.5 text-right">
                  <span className="font-serif text-3xl font-extrabold leading-none text-[#FFB703] tabular-nums">
                    {athlete.points.toLocaleString('en-IN')}
                  </span>
                  <TrendingUp className="hidden h-4 w-4 text-[#22C55E] sm:inline-block" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
