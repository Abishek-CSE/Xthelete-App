import React, { useState } from 'react';
import { ArrowRight, Flame, ShieldCheck, Trophy } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import SafeImage from '../ui/SafeImage';
import { PLATFORM_STATS, SPORTS } from '../../data/sports';
import { useApp } from '../../context/AppContext';
import { classNames } from '../../utils/formatters';

const HERO_SPORTS = SPORTS.slice(0, 4);

export default function HeroSection() {
  const { openAuth } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSport = HERO_SPORTS[activeIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B132B] via-[#131E3A] to-[#1D4ED8] pt-28 pb-16 text-white speed-stripes lg:pt-32 lg:pb-20">
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5">
              <Flame className="h-3.5 w-3.5 text-[#FFB703]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                Season 2027 · India’s Sports Platform
              </span>
            </div>

            <h1 className="mt-6 font-serif text-[4.5rem] font-extrabold italic uppercase leading-[0.88] tracking-tight xl:text-[5.8rem]">
              Compete like a{' '}
              <span className="text-[#FFB703]">champion.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 lg:text-lg">
              Discover verified tournaments across India, track live match scores, climb transparent
              athlete rankings, and connect grassroots talent directly with sponsors.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" onClick={() => openAuth('signup')}>
                Create My Profile
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline-light" size="lg" to="/organizers">
                Host Tournament
              </Button>
              <Button variant="ghost-light" size="md" to="/tournaments">
                Explore Draws →
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap gap-2">
              {HERO_SPORTS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={classNames(
                    'rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all',
                    idx === activeIndex
                      ? 'bg-[#FFB703] text-[#0B132B] shadow-md'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  )}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Dynamic Stadium Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] bg-[#0B132B] p-2.5 shadow-2xl">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.5rem]">
                  <SafeImage
                    key={activeSport.id}
                    src={activeSport.image}
                    alt={activeSport.name}
                    fallbackLabel={activeSport.name}
                    className="h-full w-full object-cover animate-fade-slide"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/25 to-transparent" />

                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF3B5C] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                      ● Active Circuit
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#0B132B]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1D4ED8]" />
                      Verified
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB703]">
                      {activeSport.players} Athletes · {activeSport.tournaments} Events
                    </p>
                    <p className="font-serif text-5xl font-extrabold italic uppercase leading-none">
                      {activeSport.name}
                    </p>
                    <p className="mt-1 text-xs text-white/80">{activeSport.tagline}</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-5 rounded-2xl bg-[#FFB703] px-4 py-3 text-[#0B132B] shadow-xl animate-float-slow">
                <div className="flex items-center gap-2.5">
                  <Trophy className="h-6 w-6" />
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider">Top Pool</p>
                    <p className="font-serif text-2xl font-extrabold leading-none tabular-nums">
                      ₹1,00,000
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean High-Contrast Stats Bar */}
        <div
          aria-label="Platform Achievements"
          className="mt-16 grid grid-cols-4 gap-4"
        >
          {PLATFORM_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/10 px-6 py-5"
            >
              <p className="font-serif text-5xl font-extrabold leading-none text-[#FFB703] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1.5 font-display text-sm font-bold text-white">{stat.label}</p>
              <p className="text-xs text-white/65">{stat.detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
