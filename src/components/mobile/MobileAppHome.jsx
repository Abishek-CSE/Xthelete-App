import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Flame,
  MapPin,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import SafeImage from '../ui/SafeImage';
import { TOURNAMENTS } from '../../data/tournaments';
import { ATHLETE_RANKINGS } from '../../data/rankings';
import { SPORTS } from '../../data/sports';
import { useApp } from '../../context/AppContext';
import { classNames, formatDateRange, formatINR, getFillPercent } from '../../utils/formatters';

const CITIES = ['All Cities', 'Chennai', 'Vellore', 'Coimbatore', 'Bangalore'];

const LIVE_MATCHES = [
  {
    id: 'm1',
    sport: 'Badminton',
    event: 'Vellore Trophy QF1',
    p1: 'Karthik S.',
    p2: 'Rohan D.',
    s1: ['21', '18'],
    s2: ['16', '15'],
    court: 'Court 1',
  },
  {
    id: 'm2',
    sport: 'Football',
    event: 'TakaroTurf Cup SF',
    p1: 'FCSA Chennai',
    p2: 'Nila United',
    s1: ['3'],
    s2: ['2'],
    court: "74' LIVE",
  },
];

export default function MobileAppHome({ onRegister, onSelectAthlete }) {
  const { user, openAuth, registeredIds } = useApp();
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedSport, setSelectedSport] = useState('All');

  const heroEvent = TOURNAMENTS[0];

  const events = useMemo(() => {
    return TOURNAMENTS.filter((t) => {
      if (t.status === 'Completed') return false;
      const matchesCity = selectedCity === 'All Cities' || t.city === selectedCity;
      const matchesSport = selectedSport === 'All' || t.sport === selectedSport;
      return matchesCity && matchesSport;
    });
  }, [selectedCity, selectedSport]);

  const topAthletes = useMemo(() => {
    return [...ATHLETE_RANKINGS]
      .filter((a) => selectedSport === 'All' || a.sport === selectedSport)
      .sort((a, b) => b.points - a.points)
      .slice(0, 3);
  }, [selectedSport]);

  return (
    <div className="min-h-screen bg-[#F1F5F9] pt-16 pb-24 lg:hidden">
      {/* Curved Midnight Navy App Header with Overlapping Hero Card */}
      <div className="rounded-b-[2rem] bg-gradient-to-br from-[#0B132B] via-[#131E3A] to-[#1D4ED8] px-4 pb-16 pt-3 text-white speed-stripes">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold text-[#FFB703]">
              {user ? 'Welcome back' : 'India’s Sports Ecosystem'}
            </p>
            <h1 className="font-display text-2xl font-extrabold leading-tight">
              {user ? user.name.split(' ')[0] : 'Play. Rank. Rise.'}
            </h1>
          </div>

          <label htmlFor="mobile-city-select" className="sr-only">
            Select city
          </label>
          <div className="flex items-center rounded-full bg-white/15 px-3 py-1.5">
            <MapPin className="mr-1 h-3.5 w-3.5 text-[#FFB703]" />
            <select
              id="mobile-city-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-transparent text-xs font-bold text-white focus:outline-none"
            >
              {CITIES.map((city) => (
                <option key={city} value={city} className="bg-[#0B132B] text-white">
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Overlapping Featured Championship Photo Card */}
      <div className="-mt-12 px-4">
        <div className="relative overflow-hidden rounded-3xl bg-[#0B132B] shadow-editorial">
          <div className="relative aspect-[16/9]">
            <SafeImage
              src={heroEvent.image}
              alt={heroEvent.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/55 to-transparent" />

            <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB703] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0B132B]">
                <Flame className="h-3 w-3" /> Featured
              </span>
              <span className="rounded-full bg-[#FF3B5C] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                {heroEvent.city}
              </span>
            </div>

            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFB703]">
                  {heroEvent.sport} • {formatDateRange(heroEvent.startDate, heroEvent.endDate)}
                </p>
                <h2 className="truncate font-display text-xl font-extrabold leading-tight">
                  {heroEvent.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onRegister(heroEvent)}
                className="shrink-0 rounded-full bg-[#FF3B5C] px-4 py-2 text-xs font-extrabold text-white shadow-track active:scale-95"
              >
                {formatINR(heroEvent.prizePool)}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Circular Photo Sport Stories (Playo / Instagram style!) */}
      <div className="pt-5">
        <div className="no-scrollbar flex gap-3.5 overflow-x-auto px-4 pb-1">
          <button
            type="button"
            onClick={() => setSelectedSport('All')}
            className="flex shrink-0 flex-col items-center gap-1.5"
          >
            <span
              className={classNames(
                'flex h-16 w-16 items-center justify-center rounded-full p-[2.5px] transition',
                selectedSport === 'All'
                  ? 'bg-gradient-to-br from-[#FF3B5C] to-[#FFB703]'
                  : 'bg-[#CBD5E1]'
              )}
            >
              <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0B132B] text-xs font-extrabold text-white">
                ALL
              </span>
            </span>
            <span className="text-[11px] font-bold text-[#0B132B]">All</span>
          </button>

          {SPORTS.slice(0, 8).map((sport) => {
            const active = selectedSport === sport.name;
            return (
              <button
                key={sport.id}
                type="button"
                onClick={() => setSelectedSport(sport.name)}
                className="flex shrink-0 flex-col items-center gap-1.5"
              >
                <span
                  className={classNames(
                    'flex h-16 w-16 items-center justify-center rounded-full p-[2.5px] transition',
                    active
                      ? 'bg-gradient-to-br from-[#FF3B5C] to-[#FFB703]'
                      : 'bg-[#CBD5E1]'
                  )}
                >
                  <span className="h-full w-full overflow-hidden rounded-full border-2 border-white bg-[#0B132B]">
                    <SafeImage
                      src={sport.image}
                      alt={sport.name}
                      fallbackLabel={sport.name.slice(0, 2)}
                      className="h-full w-full object-cover"
                    />
                  </span>
                </span>
                <span
                  className={classNames(
                    'text-[11px] font-semibold',
                    active ? 'font-bold text-[#FF3B5C]' : 'text-[#334155]'
                  )}
                >
                  {sport.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Swipeable Live Match Scorecards (ESPN / SofaScore Style) */}
      <section className="pt-5">
        <div className="mb-2.5 flex items-center justify-between px-4">
          <h2 className="inline-flex items-center gap-2 font-display text-base font-extrabold text-[#0B132B]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B5C] animate-pulse" />
            Live Matches
          </h2>
          <Link to="/scorecard" className="text-xs font-bold text-[#1D4ED8]">
            Scorer →
          </Link>
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
          {LIVE_MATCHES.map((m) => (
            <Link
              key={m.id}
              to="/scorecard"
              className="w-[82vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#0B132B] text-white shadow-editorial-sm active:scale-[0.99]"
            >
              <div className="flex items-center justify-between bg-[#131E3A] px-3.5 py-2 text-[10px] font-bold uppercase tracking-wider">
                <span className="text-[#FF3B5C]">● {m.sport}</span>
                <span className="text-white/70">{m.event} · {m.court}</span>
              </div>
              <div className="space-y-2 px-4 py-3">
                <div className="flex items-center justify-between text-sm font-bold">
                  <span className="truncate">{m.p1}</span>
                  <span className="flex gap-2 font-serif text-2xl leading-none tabular-nums text-[#FFB703]">
                    {m.s1.map((sc, i) => (
                      <span key={i}>{sc}</span>
                    ))}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm font-semibold text-white/80">
                  <span className="truncate">{m.p2}</span>
                  <span className="flex gap-2 font-serif text-2xl leading-none tabular-nums text-white/75">
                    {m.s2.map((sc, i) => (
                      <span key={i}>{sc}</span>
                    ))}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Elevated White Event Cards Feed */}
      <section className="px-4 pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-[#0B132B]">
            Upcoming Tournaments
          </h2>
          <Link to="/tournaments" className="text-xs font-bold text-[#1D4ED8]">
            View All ({events.length})
          </Link>
        </div>

        <div className="space-y-3">
          {events.slice(0, 5).map((t) => {
            const isRegistered = registeredIds.includes(t.id);
            const fillPct = getFillPercent(t.registered, t.capacity);
            return (
              <article
                key={t.id}
                className="flex gap-3.5 rounded-3xl bg-white p-3 shadow-soft transition active:scale-[0.99]"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#0B132B]">
                  <SafeImage
                    src={t.image}
                    alt={t.title}
                    fallbackLabel={t.sport}
                    className="h-full w-full object-cover"
                  />
                  {t.status === 'Live' && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-[#FF3B5C] px-2 py-0.5 text-[9px] font-extrabold uppercase text-white">
                      LIVE
                    </span>
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                        {t.sport} • {t.city}
                      </span>
                      <span className="text-[10px] font-bold text-[#64748B] tabular-nums">
                        {fillPct}%
                      </span>
                    </div>
                    <h3 className="truncate font-display text-[15px] font-bold text-[#0B132B]">
                      {t.title}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#64748B]">
                      <Calendar className="h-3 w-3 shrink-0" />
                      {formatDateRange(t.startDate, t.endDate)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1.5">
                    <div>
                      <p className="font-serif text-xl font-extrabold leading-none text-[#0B132B] tabular-nums">
                        {formatINR(t.prizePool)}
                      </p>
                      <div className="mt-1 h-1 w-20 overflow-hidden rounded-full bg-[#E2E8F0]">
                        <div
                          className={`h-full rounded-full ${fillPct >= 80 ? 'bg-[#FF3B5C]' : 'bg-[#1D4ED8]'}`}
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                    </div>

                    {isRegistered ? (
                      <span className="rounded-full bg-[#DCFCE7] px-3 py-1.5 text-[11px] font-bold text-[#15803D]">
                        Entered ✓
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onRegister(t)}
                        className="rounded-full bg-[#1D4ED8] px-4 py-1.5 text-xs font-bold text-white shadow-sm active:scale-95"
                      >
                        Enter
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {events.length === 0 && (
            <div className="rounded-3xl bg-white px-4 py-8 text-center shadow-soft">
              <p className="text-sm font-bold text-[#0B132B]">No events for this filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCity('All Cities');
                  setSelectedSport('All');
                }}
                className="mt-3 rounded-full bg-[#FF3B5C] px-4 py-1.5 text-xs font-bold text-white"
              >
                Show All Events
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Gold / Silver / Bronze Top Athletes Leaderboard */}
      <section className="px-4 pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold text-[#0B132B]">
            <Trophy className="h-5 w-5 text-[#FFB703]" />
            Top Athletes
          </h2>
          <Link to="/rankings" className="text-xs font-bold text-[#1D4ED8]">
            Leaderboard →
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-soft">
          <div className="divide-y divide-[#F1F5F9]">
            {topAthletes.map((athlete, idx) => {
              const medalBg =
                idx === 0
                  ? 'bg-[#FFB703] text-[#0B132B]'
                  : idx === 1
                  ? 'bg-[#CBD5E1] text-[#0B132B]'
                  : 'bg-[#FDE68A] text-[#92400E]';
              return (
                <button
                  key={athlete.id}
                  type="button"
                  onClick={() => onSelectAthlete(athlete)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition active:bg-[#F8FAFC]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-base font-extrabold ${medalBg}`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1 truncate font-display text-sm font-bold text-[#0B132B]">
                        {athlete.name}
                        {athlete.verified && <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />}
                      </p>
                      <p className="truncate text-[11px] text-[#64748B]">
                        {athlete.sport} • {athlete.city}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="font-serif text-2xl font-extrabold leading-none text-[#0B132B] tabular-nums">
                      {athlete.points.toLocaleString('en-IN')}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#94A3B8]" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bold Athlete Profile Promo Banner */}
      {!user && (
        <div className="px-4 pt-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1D4ED8] to-[#0B132B] p-5 text-white shadow-editorial speed-stripes">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#FFB703]">
              23,000+ Verified Athletes
            </p>
            <h2 className="mt-1 font-display text-xl font-extrabold leading-tight">
              Turn every match into your sports resume.
            </h2>
            <p className="mt-1.5 text-xs text-white/80">
              Free profile, verified rankings, and direct sponsor discovery.
            </p>
            <button
              type="button"
              onClick={() => openAuth('signup')}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FF3B5C] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-track active:scale-95"
            >
              Create My Profile
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
