import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import TournamentCard from '../tournaments/TournamentCard';
import Reveal from '../shared/Reveal';
import { TOURNAMENTS } from '../../data/tournaments';
import { classNames } from '../../utils/formatters';

const TABS = ['All Open', 'Live', 'Closing Soon'];

export default function FeaturedTournaments({ onRegister }) {
  const [tab, setTab] = useState('All Open');

  const events = TOURNAMENTS.filter((t) => {
    if (t.status === 'Completed') return false;
    if (tab === 'All Open') return true;
    return t.status === tab;
  }).slice(0, 6);

  return (
    <section className="border-t border-ink/10 bg-linen/70 py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Entry Passes"
              title="Upcoming"
              highlight="tournaments."
              subtitle="Clean categories, transparent INR prize pools, and instant slot confirmation across Chennai, Coimbatore, Bengaluru & Vellore."
            />

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex rounded-full border border-ink/10 bg-cream p-1 shadow-soft">
                {TABS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTab(item)}
                    className={classNames(
                      'rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 ease-smooth',
                      tab === item ? 'bg-ink text-chalk shadow-sm' : 'text-ink-muted hover:text-ink'
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <Button to="/tournaments" variant="outline" size="sm">
                Full Calendar
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Mobile Horizontal Snap Carousel */}
        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:hidden">
          {events.map((tournament) => (
            <div key={tournament.id} className="w-[86vw] max-w-[340px] shrink-0 snap-start">
              <TournamentCard tournament={tournament} onRegister={onRegister} />
            </div>
          ))}
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-2 xl:grid-cols-3">
          {events.map((tournament, idx) => (
            <Reveal key={tournament.id} delay={idx * 60}>
              <TournamentCard tournament={tournament} onRegister={onRegister} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
