import React, { useState } from 'react';
import { CalendarCheck, CreditCard, GitBranch, Handshake, Radio, Trophy } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';

const FEATURES = [
  {
    icon: CalendarCheck,
    title: 'Zero-Friction Entries',
    desc: 'Custom tournament pages with category caps, team rosters, and instant confirmations.',
  },
  {
    icon: CreditCard,
    title: 'Automated Payments',
    desc: 'Transparent entry collection with digital receipts and zero manual screenshot tracking.',
  },
  {
    icon: GitBranch,
    title: 'Smart Draws & Fixtures',
    desc: 'Build knockout, league, or Swiss brackets in seconds and notify players automatically.',
  },
  {
    icon: Radio,
    title: 'Live Court Scoring',
    desc: 'Sync court-side score cards across badminton, tennis, and table tennis directly to rankings.',
  },
];

export default function OrganizersPage() {
  const { showToast } = useApp();
  const [tab, setTab] = useState('organizer');
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [sport, setSport] = useState('Badminton');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(
      tab === 'organizer'
        ? `Thanks ${contactName}! Our tournament team will reach out shortly.`
        : `Thanks ${contactName}! Our sponsorships desk will share partnership decks soon.`
    );
    setOrgName('');
    setContactName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-chalk">
      <section className="border-b border-ink/10 bg-linen/70 pt-28 pb-16 sm:pt-32 sm:pb-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Organizers & Brands"
                title="Host better."
                highlight="Sponsor smarter."
                subtitle="Run pro-grade tournaments without spreadsheets, or connect your brand directly with 23,000+ active athletes — no login wall required."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#partner-form" variant="primary" size="lg" onClick={() => setTab('organizer')}>
                  Host a Tournament
                </Button>
                <Button href="#partner-form" variant="outline" size="lg" onClick={() => setTab('sponsor')}>
                  Brand Sponsorship
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              {[
                { val: '300+', label: 'Events Powered', tone: 'bg-cream text-ink' },
                { val: '600+', label: 'Academies', tone: 'bg-forest text-cream' },
                { val: '70%', label: 'Faster Check-in', tone: 'bg-track text-cream' },
                { val: '23K+', label: 'Athlete Reach', tone: 'bg-ink text-chalk' },
              ].map((stat) => (
                <div key={stat.label} className={`rounded-[2rem] border border-ink/10 p-5 shadow-soft ${stat.tone}`}>
                  <p className="font-serif text-4xl leading-none tabular-nums sm:text-5xl">{stat.val}</p>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wider opacity-80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="features" className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Organizer Suite"
            title="Built to scale"
            highlight="every event."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linen text-track">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="partner-form" className="border-t border-ink/10 bg-linen/70 py-16 sm:py-24">
        <div id="sponsors" />
        <Container size="narrow">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Open Inquiry"
                title="Partner with"
                highlight="Xthlete."
                subtitle="Share your event dates or brand goals directly. Zero forced login gates."
              />
              <div className="mt-6 space-y-3 text-sm text-ink-soft">
                <p className="flex items-start gap-2.5">
                  <Trophy className="mt-0.5 h-5 w-5 shrink-0 text-track" />
                  Verified event listing, digital entries, and live ranking sync.
                </p>
                <p className="flex items-start gap-2.5">
                  <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                  Direct brand activations across Chennai, Coimbatore, Bengaluru & Vellore.
                </p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-editorial sm:p-8 lg:col-span-7">
              <div className="mb-6 grid grid-cols-2 rounded-full bg-linen p-1">
                <button
                  type="button"
                  onClick={() => setTab('organizer')}
                  className={`rounded-full py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                    tab === 'organizer' ? 'bg-ink text-chalk shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Host a Tournament
                </button>
                <button
                  type="button"
                  onClick={() => setTab('sponsor')}
                  className={`rounded-full py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                    tab === 'sponsor' ? 'bg-ink text-chalk shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Brand Sponsorship
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="partner-org" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                      {tab === 'organizer' ? 'Academy / Club Name' : 'Brand / Company'}
                    </label>
                    <input
                      id="partner-org"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder={tab === 'organizer' ? 'Sai Smashers Arena' : 'Your Brand'}
                      className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="partner-contact" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                      Your Name
                    </label>
                    <input
                      id="partner-contact"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="partner-phone" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="partner-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="partner-sport" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                      Focus Sport
                    </label>
                    <select
                      id="partner-sport"
                      value={sport}
                      onChange={(e) => setSport(e.target.value)}
                      className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:outline-none"
                    >
                      <option>Badminton</option>
                      <option>Football</option>
                      <option>Cricket</option>
                      <option>Pickleball</option>
                      <option>Basketball</option>
                      <option>Multi-Sport</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="partner-notes" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                    Dates, City & Goals
                  </label>
                  <textarea
                    id="partner-notes"
                    rows="3"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share expected player count, venue city, or campaign goals…"
                    className="w-full resize-none rounded-2xl border border-ink/15 bg-chalk px-4 py-2.5 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  {tab === 'organizer' ? 'Launch Tournament Inquiry' : 'Request Sponsorship Deck'}
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
