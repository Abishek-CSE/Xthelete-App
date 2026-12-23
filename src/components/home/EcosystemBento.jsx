import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ClipboardList, Handshake, Medal, UserCheck } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../shared/Reveal';

const CARDS = [
  {
    icon: UserCheck,
    label: '01 · Identity',
    title: 'Xthlete Profile',
    desc: 'Your verified sports resume with match histories, titles, streaks, and sponsor-ready badges.',
    to: '/rankings',
    tone: 'bg-cream text-ink border-ink/10',
  },
  {
    icon: Medal,
    label: '02 · Standing',
    title: 'Live Rankings',
    desc: 'Fair, point-backed leaderboards updated from real verified tournament results.',
    to: '/rankings',
    tone: 'bg-track text-cream border-track',
  },
  {
    icon: ClipboardList,
    label: '03 · Events',
    title: 'Organizer Suite',
    desc: 'Digital entries, automated draws, instant UPI collection & court-side score cards.',
    to: '/organizers',
    tone: 'bg-forest text-cream border-forest',
  },
  {
    icon: Handshake,
    label: '04 · Growth',
    title: 'Sponsor Connect',
    desc: 'Zero login walls. Brands discover rising grassroots athletes and packed events directly.',
    to: '/organizers#sponsors',
    tone: 'bg-ink text-chalk border-ink',
  },
];

export default function EcosystemBento() {
  return (
    <section className="border-t border-ink/10 bg-linen/70 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Four Pillars"
            title="One unified"
            highlight="ecosystem."
            subtitle="Designed to move smoothly between athlete discovery, event operations, live scoring, and brand partnerships."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ icon: Icon, label, title, desc, to, tone }, idx) => (
            <Reveal key={title} delay={idx * 65}>
              <Link
                to={to}
                className={`group flex h-full flex-col justify-between rounded-[2rem] border p-6 shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-editorial sm:p-7 ${tone}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 opacity-90" />
                    <ArrowUpRight className="h-5 w-5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </div>
                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.16em] opacity-65">
                    {label}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">{title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed opacity-80">{desc}</p>
                </div>
                <span className="mt-7 inline-flex items-center text-xs font-bold uppercase tracking-wider opacity-90">
                  Explore →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
