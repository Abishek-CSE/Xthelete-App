import React from 'react';
import { Calendar, CheckCircle2, MapPin, ShieldCheck, Trophy } from 'lucide-react';
import Badge from '../ui/Badge';
import SafeImage from '../ui/SafeImage';
import { formatDateRange, formatINR, getFillPercent } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

const STATUS_TONE = {
  Live: 'track',
  Open: 'forest-soft',
  'Closing Soon': 'ember',
  Completed: 'slate',
};

export default function TournamentCard({ tournament, onRegister }) {
  const { registeredIds } = useApp();
  const isRegistered = registeredIds.includes(tournament.id);
  const isCompleted = tournament.status === 'Completed';
  const fillPct = getFillPercent(tournament.registered, tournament.capacity);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-all duration-300 ease-smooth hover:-translate-y-1.5 hover:shadow-editorial">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#0B132B]">
        <SafeImage
          src={tournament.image}
          alt={tournament.title}
          fallbackLabel={tournament.sport}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B132B]/85 via-transparent to-transparent" />

        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
          <Badge tone={STATUS_TONE[tournament.status] || 'slate'} dot={tournament.status === 'Live'}>
            {tournament.status}
          </Badge>
          <span className="rounded-full bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0B132B] shadow-sm">
            {tournament.sport}
          </span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
            <Calendar className="h-3.5 w-3.5 text-[#FFB703]" />
            <span className="tabular-nums">{formatDateRange(tournament.startDate, tournament.endDate)}</span>
          </span>
          {tournament.verified && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FFB703]" />
              Verified
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
          {tournament.category} · {tournament.city}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#0B132B] group-hover:text-[#1D4ED8] transition-colors">
          {tournament.title}
        </h3>
        <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#64748B]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{tournament.venue}</span>
        </p>

        <div className="mt-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#64748B]">
            <span className="tabular-nums">
              {tournament.registered} / {tournament.capacity} slots
            </span>
            <span className="tabular-nums font-bold text-[#0B132B]">{fillPct}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isCompleted ? 'bg-[#94A3B8]' : fillPct >= 80 ? 'bg-[#FF3B5C]' : 'bg-[#1D4ED8]'
              }`}
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[#F1F5F9] px-5 py-4">
        <div className="flex items-baseline gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Prize</p>
            <p className="font-serif text-2xl font-extrabold leading-none text-[#0B132B] tabular-nums">
              {formatINR(tournament.prizePool)}
            </p>
          </div>
          <div className="h-6 w-px bg-[#E2E8F0]" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Fee</p>
            <p className="text-sm font-bold text-[#0B132B] tabular-nums">{formatINR(tournament.entryFee)}</p>
          </div>
        </div>

        {isRegistered ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3.5 py-2 text-xs font-bold text-[#15803D]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Entered
          </span>
        ) : isCompleted ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#64748B]">
            <Trophy className="h-3.5 w-3.5" />
            Closed
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onRegister(tournament)}
            className="rounded-full bg-[#0B132B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#FF3B5C] active:scale-95"
          >
            Enter Now
          </button>
        )}
      </div>
    </article>
  );
}
