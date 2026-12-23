import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { formatDateRange, formatINR } from '../../utils/formatters';
import { useApp } from '../../context/AppContext';

export default function RegistrationModal({ tournament, onClose }) {
  const { registerTournament, user } = useApp();
  const [playerName, setPlayerName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('');

  useEffect(() => {
    if (tournament) setSelectedEvent(tournament.events?.[0] || 'Open');
  }, [tournament]);

  useEffect(() => {
    if (user?.name) setPlayerName(user.name);
  }, [user]);

  if (!tournament) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    registerTournament(tournament.id, tournament.title);
    onClose();
  };

  return (
    <Modal
      isOpen={Boolean(tournament)}
      onClose={onClose}
      title="Reserve Your Slot"
      subtitle={tournament.title}
      maxWidth="max-w-lg"
    >
      <div className="mb-5 rounded-2xl border border-ink/10 bg-chalk p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Calendar className="h-3.5 w-3.5 text-track" />
            {formatDateRange(tournament.startDate, tournament.endDate)}
          </span>
          <span className="font-bold text-ink tabular-nums">
            Fee: {formatINR(tournament.entryFee)}
          </span>
        </div>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-muted">
          <MapPin className="h-3.5 w-3.5 text-track" />
          {tournament.venue}, {tournament.city}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="reg-player-name" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Athlete / Team Name
          </label>
          <input
            id="reg-player-name"
            name="playerName"
            type="text"
            required
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter full name"
            className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="reg-phone" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            WhatsApp Number (for fixtures & alerts)
          </label>
          <input
            id="reg-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="reg-event" className="mb-1.5 block text-xs font-semibold text-ink-soft">
            Event Division
          </label>
          <select
            id="reg-event"
            name="eventDivision"
            value={selectedEvent}
            onChange={(e) => setSelectedEvent(e.target.value)}
            className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:outline-none"
          >
            {tournament.events?.map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Confirm Entry · {formatINR(tournament.entryFee)}
        </Button>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-medium text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-forest" />
            Verified organizer
          </span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
            Instant fixture alerts
          </span>
        </div>
      </form>
    </Modal>
  );
}
