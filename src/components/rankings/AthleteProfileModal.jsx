import React from 'react';
import { Award, CheckCircle2, MapPin, ShieldCheck, TrendingUp, Trophy } from 'lucide-react';
import Modal from '../ui/Modal';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function AthleteProfileModal({ athlete, onClose }) {
  if (!athlete) return null;

  const winRate = Math.round((athlete.wins / Math.max(1, athlete.wins + athlete.losses)) * 100);

  return (
    <Modal
      isOpen={Boolean(athlete)}
      onClose={onClose}
      title="Athlete Dossier"
      subtitle={`${athlete.handle} · ${athlete.sport}`}
      maxWidth="max-w-lg"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-forest font-serif text-3xl italic text-cream">
          {athlete.name
            .split(' ')
            .map((w) => w[0])
            .join('')
            .slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-xl font-bold text-ink">{athlete.name}</h4>
            {athlete.verified && <ShieldCheck className="h-5 w-5 text-forest" />}
          </div>
          <p className="mt-0.5 text-xs font-medium text-ink-muted">
            {athlete.category} · {athlete.academy}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-muted">
            <MapPin className="h-3.5 w-3.5 text-track" />
            {athlete.city}, India
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="track">Rank #{athlete.rank} {athlete.sport}</Badge>
            {athlete.sponsorReady && <Badge tone="forest-soft">Sponsor Ready</Badge>}
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">{athlete.bio}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Points', value: athlete.points.toLocaleString('en-IN'), icon: TrendingUp },
          { label: 'Win Rate', value: `${winRate}%`, icon: Award },
          { label: 'Titles', value: athlete.titles, icon: Trophy },
          { label: 'Streak', value: athlete.streak, icon: CheckCircle2 },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-ink/10 bg-chalk p-3 text-center">
            <Icon className="mx-auto h-4 w-4 text-track" />
            <p className="mt-1.5 font-serif text-3xl leading-none text-ink tabular-nums">{value}</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-ink-muted">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
          Verified Recent Results
        </p>
        <div className="space-y-2">
          {athlete.recentResults.map((res) => (
            <div
              key={res.event}
              className="flex items-center justify-between rounded-2xl border border-ink/10 bg-chalk px-4 py-2.5 text-xs"
            >
              <div>
                <p className="font-bold text-ink">{res.event}</p>
                <p className="text-ink-muted">{res.result}</p>
              </div>
              <span className="rounded-full bg-forest-soft px-2.5 py-1 font-bold text-forest tabular-nums">
                {res.pts}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <Button to="/organizers#sponsors" variant="primary" className="flex-1" onClick={onClose}>
          Inquire Sponsorship
        </Button>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
