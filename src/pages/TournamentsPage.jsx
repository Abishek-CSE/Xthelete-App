import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import TournamentCard from '../components/tournaments/TournamentCard';
import RegistrationModal from '../components/tournaments/RegistrationModal';
import {
  TOURNAMENTS,
  TOURNAMENT_CATEGORIES,
  TOURNAMENT_CITIES,
  TOURNAMENT_STATUSES,
} from '../data/tournaments';
import { SPORTS } from '../data/sports';
import { classNames } from '../utils/formatters';

export default function TournamentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sport, setSport] = useState(searchParams.get('sport') || 'All');
  const [city, setCity] = useState('All');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState(searchParams.get('status') || 'All');
  const [selectedTournament, setSelectedTournament] = useState(null);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const sportParam = searchParams.get('sport');
    const statusParam = searchParams.get('status');
    if (qParam !== null) setQuery(qParam);
    if (sportParam) setSport(sportParam);
    if (statusParam) setStatus(statusParam);
  }, [searchParams]);

  const sportOptions = ['All', ...SPORTS.map((s) => s.name)];

  const filtered = useMemo(() => {
    return TOURNAMENTS.filter((t) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.venue.toLowerCase().includes(q) ||
        t.sport.toLowerCase().includes(q);
      const matchesSport = sport === 'All' || t.sport.toLowerCase() === sport.toLowerCase();
      const matchesCity = city === 'All' || t.city === city;
      const matchesCategory = category === 'All' || t.category === category;
      const matchesStatus = status === 'All' || t.status === status;
      return matchesQuery && matchesSport && matchesCity && matchesCategory && matchesStatus;
    });
  }, [query, sport, city, category, status]);

  const resetFilters = () => {
    setQuery('');
    setSport('All');
    setCity('All');
    setCategory('All');
    setStatus('All');
    setSearchParams({});
  };

  const hasFilters = query || sport !== 'All' || city !== 'All' || category !== 'All' || status !== 'All';

  return (
    <div className="min-h-screen bg-chalk">
      <section className="border-b border-ink/10 bg-linen/70 pt-28 pb-12 sm:pt-32 sm:pb-14">
        <Container>
          <SectionHeading
            eyebrow="2027 Calendar"
            title="Verified"
            highlight="tournaments."
            subtitle="Filter across every sport, city, and division with transparent INR prize pools and instant online entry."
          />

          <div className="mt-8 flex flex-col gap-3 rounded-[2rem] border border-ink/10 bg-cream p-3 shadow-soft sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <label htmlFor="tournament-search" className="sr-only">
                Search tournaments
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="tournament-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by event name, venue, sport, or city…"
                className="w-full rounded-full bg-transparent py-2.5 pl-11 pr-4 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 px-1 sm:px-0">
              {TOURNAMENT_STATUSES.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatus(st)}
                  className={classNames(
                    'rounded-full px-3.5 py-2 text-xs font-bold transition-all duration-300',
                    status === st
                      ? 'bg-ink text-chalk shadow-sm'
                      : 'bg-linen text-ink-soft hover:text-ink'
                  )}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-12">
        <div className="flex flex-col gap-4 rounded-3xl border border-ink/10 bg-cream p-4 shadow-soft sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink">
            <SlidersHorizontal className="h-4 w-4 text-track" />
            Refine
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:items-center">
            <select
              aria-label="Filter by sport"
              value={sport}
              onChange={(e) => setSport(e.target.value)}
              className="rounded-full border border-ink/15 bg-chalk px-4 py-2 text-sm font-medium text-ink focus:border-track focus:outline-none"
            >
              {sportOptions.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Sports' : s}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-full border border-ink/15 bg-chalk px-4 py-2 text-sm font-medium text-ink focus:border-track focus:outline-none"
            >
              {TOURNAMENT_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Cities' : c}
                </option>
              ))}
            </select>
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-full border border-ink/15 bg-chalk px-4 py-2 text-sm font-medium text-ink focus:border-track focus:outline-none"
            >
              {TOURNAMENT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <span className="text-xs font-semibold text-ink-muted tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'event' : 'events'}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-track-soft px-3 py-1.5 text-xs font-bold text-track transition hover:bg-track hover:text-cream"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((tournament) => (
              <TournamentCard
                key={tournament.id}
                tournament={tournament}
                onRegister={setSelectedTournament}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-[2rem] border border-dashed border-ink/20 bg-cream px-6 py-16 text-center">
            <p className="font-serif text-4xl italic text-ink">No matching events.</p>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
              Try broadening your sport, city, or status filters to see more verified draws.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-chalk transition hover:bg-track"
            >
              Show All Tournaments
            </button>
          </div>
        )}
      </Container>

      <RegistrationModal
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
      />
    </div>
  );
}
