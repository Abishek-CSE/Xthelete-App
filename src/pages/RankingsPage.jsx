import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, Minus, Search, ShieldCheck, Trophy } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Badge from '../components/ui/Badge';
import AthleteProfileModal from '../components/rankings/AthleteProfileModal';
import { ATHLETE_RANKINGS, RANKING_SPORTS } from '../data/rankings';
import { classNames } from '../utils/formatters';

export default function RankingsPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sport, setSport] = useState('All');
  const [selectedAthlete, setSelectedAthlete] = useState(null);

  const ranked = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^@/, '');
    return ATHLETE_RANKINGS.filter((a) => {
      const matchesSport = sport === 'All' || a.sport === sport;
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.handle.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.academy.toLowerCase().includes(q);
      return matchesSport && matchesQuery;
    }).sort((a, b) => b.points - a.points);
  }, [query, sport]);

  const topThree = ranked.slice(0, 3);

  return (
    <div className="min-h-screen bg-chalk">
      <section className="bg-forest pt-28 pb-14 text-cream sm:pt-32">
        <Container>
          <SectionHeading
            eyebrow="Official Leaderboards"
            title="Xthlete"
            highlight="rankings."
            subtitle="Match-backed athlete standings across verified tournaments. Click any row to view their full career dossier."
            dark
          />

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {RANKING_SPORTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSport(s)}
                  className={classNames(
                    'shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300',
                    sport === s
                      ? 'bg-cream text-forest shadow-sm'
                      : 'border border-cream/25 text-cream/80 hover:border-cream hover:text-cream'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="ranking-search" className="sr-only">
                Search athlete rankings
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/55" />
              <input
                id="ranking-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search athlete, @handle, city…"
                className="w-full rounded-full border border-cream/20 bg-cream/10 py-2.5 pl-10 pr-4 text-sm text-cream placeholder:text-cream/55 focus:border-cream focus:outline-none"
              />
            </div>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {topThree.length > 0 && (
          <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {topThree.map((athlete, idx) => (
              <button
                key={athlete.id}
                type="button"
                onClick={() => setSelectedAthlete(athlete)}
                className={classNames(
                  'group flex flex-col rounded-[2rem] border p-6 text-left transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-editorial',
                  idx === 0
                    ? 'border-track bg-track text-cream shadow-track'
                    : 'border-ink/10 bg-cream text-ink shadow-soft'
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={classNames(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider',
                      idx === 0 ? 'bg-ink text-chalk' : 'bg-linen text-ink'
                    )}
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    No. {idx + 1}
                  </span>
                  <span className={classNames('text-xs font-semibold', idx === 0 ? 'text-cream/85' : 'text-ink-muted')}>
                    {athlete.sport}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3.5">
                  <div
                    className={classNames(
                      'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-serif text-2xl italic',
                      idx === 0 ? 'bg-cream/20 text-cream' : 'bg-forest text-cream'
                    )}
                  >
                    {athlete.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 truncate font-display text-lg font-bold">
                      {athlete.name}
                      {athlete.verified && (
                        <ShieldCheck className={classNames('h-4 w-4 shrink-0', idx === 0 ? 'text-cream' : 'text-forest')} />
                      )}
                    </p>
                    <p className={classNames('truncate text-xs', idx === 0 ? 'text-cream/75' : 'text-ink-muted')}>
                      {athlete.academy} · {athlete.city}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-end justify-between border-t pt-4 border-current/15">
                  <div>
                    <p className={classNames('text-[10px] font-bold uppercase tracking-wider', idx === 0 ? 'text-cream/70' : 'text-ink-muted')}>
                      Points
                    </p>
                    <p className="font-serif text-4xl leading-none tabular-nums">
                      {athlete.points.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className={classNames('text-xs font-bold tabular-nums', idx === 0 ? 'text-cream/90' : 'text-ink-soft')}>
                    {athlete.wins}W–{athlete.losses}L · {athlete.streak}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Mobile Stacked Leaderboard Cards */}
        <div className="space-y-3 md:hidden">
          {ranked.map((athlete, idx) => {
            const delta = athlete.prevRank - athlete.rank;
            return (
              <button
                key={athlete.id}
                type="button"
                onClick={() => setSelectedAthlete(athlete)}
                className="flex w-full items-center justify-between gap-3 rounded-[1.6rem] border border-ink/10 bg-cream p-4 text-left shadow-soft active:scale-[0.99]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex w-7 shrink-0 flex-col items-center">
                    <span className="font-serif text-xl italic leading-none text-ink tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {delta > 0 ? (
                      <span className="text-[10px] font-bold text-forest">+{delta}</span>
                    ) : delta < 0 ? (
                      <span className="text-[10px] font-bold text-track">{delta}</span>
                    ) : (
                      <span className="text-[10px] text-ink-muted">–</span>
                    )}
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest font-serif text-lg italic text-cream">
                    {athlete.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate font-display text-sm font-bold text-ink">
                      {athlete.name}
                      {athlete.verified && <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-forest" />}
                    </p>
                    <p className="truncate text-[11px] text-ink-muted">
                      {athlete.sport} · {athlete.city}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-serif text-2xl leading-none text-ink tabular-nums">
                    {athlete.points.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[10px] font-semibold text-ink-muted">pts</p>
                </div>
              </button>
            );
          })}
          {ranked.length === 0 && (
            <div className="rounded-3xl bg-cream px-6 py-10 text-center text-sm text-ink-muted">
              No athletes match your search.
            </div>
          )}
        </div>

        {/* Tablet & Desktop Table */}
        <div className="hidden overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-soft md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/10 bg-linen/70 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Move</th>
                  <th className="px-6 py-4">Athlete</th>
                  <th className="px-6 py-4">Sport</th>
                  <th className="px-6 py-4">City</th>
                  <th className="px-6 py-4 text-right">Titles</th>
                  <th className="px-6 py-4 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {ranked.map((athlete, idx) => {
                  const delta = athlete.prevRank - athlete.rank;
                  return (
                    <tr
                      key={athlete.id}
                      onClick={() => setSelectedAthlete(athlete)}
                      className="cursor-pointer transition hover:bg-linen/50"
                    >
                      <td className="px-6 py-4 font-serif text-2xl italic text-ink tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="px-6 py-4">
                        {delta > 0 ? (
                          <span className="inline-flex items-center gap-0.5 text-xs font-bold text-forest">
                            <ArrowUpRight className="h-4 w-4" />+{delta}
                          </span>
                        ) : delta < 0 ? (
                          <span className="inline-flex items-center gap-0.5 text-xs font-bold text-track">
                            <ArrowDownRight className="h-4 w-4" />
                            {delta}
                          </span>
                        ) : (
                          <Minus className="h-4 w-4 text-ink-muted" />
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-forest font-serif text-lg italic text-cream">
                            {athlete.name
                              .split(' ')
                              .map((w) => w[0])
                              .join('')
                              .slice(0, 2)}
                          </div>
                          <div>
                            <p className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                              {athlete.name}
                              {athlete.verified && <ShieldCheck className="h-4 w-4 text-forest" />}
                            </p>
                            <p className="text-xs text-ink-muted">{athlete.handle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge tone="slate">{athlete.sport}</Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-ink-soft">{athlete.city}</td>
                      <td className="px-6 py-4 text-right font-bold text-ink tabular-nums">{athlete.titles}</td>
                      <td className="px-6 py-4 text-right font-serif text-2xl text-ink tabular-nums">
                        {athlete.points.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {ranked.length === 0 && (
            <div className="px-6 py-14 text-center text-sm text-ink-muted">
              No athletes match your search.
            </div>
          )}
        </div>
      </Container>

      <AthleteProfileModal
        athlete={selectedAthlete}
        onClose={() => setSelectedAthlete(null)}
      />
    </div>
  );
}
