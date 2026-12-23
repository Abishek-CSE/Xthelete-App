import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Zap } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';

export default function ContactPage() {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(`Message received, ${name}! Our support team will reply soon.`);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-chalk">
      <section className="border-b border-ink/10 bg-linen/70 pt-28 pb-14 sm:pt-32">
        <Container>
          <SectionHeading
            eyebrow="Contact Support"
            title="Talk to our"
            highlight="team."
            subtitle="Questions about tournaments, athlete profiles, sponsorships, or careers? Real human support — zero automated loops."
          />
        </Container>
      </section>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-[2rem] bg-forest p-7 text-cream shadow-editorial sm:p-8">
              <h2 className="font-serif text-3xl italic">Direct Channels</h2>
              <p className="mt-1.5 text-sm text-cream/75">
                Reach us during working hours via email, WhatsApp, or phone.
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href="mailto:xthlete.in@gmail.com"
                  className="flex items-center gap-3.5 rounded-2xl border border-cream/15 bg-cream/10 p-4 transition hover:bg-cream/15"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-track text-cream">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-cream/65">Email</p>
                    <p className="text-sm font-semibold text-cream">xthlete.in@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919150397122"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-cream/15 bg-cream/10 p-4 transition hover:bg-cream/15"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream text-forest">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-cream/65">WhatsApp</p>
                    <p className="text-sm font-semibold text-cream">+91 91503 97122</p>
                  </div>
                </a>

                <a
                  href="tel:+919150397122"
                  className="flex items-center gap-3.5 rounded-2xl border border-cream/15 bg-cream/10 p-4 transition hover:bg-cream/15"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream/15 text-cream">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-cream/65">Phone</p>
                    <p className="text-sm font-semibold text-cream">+91 91503 97122</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-cream/15 bg-cream/10 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream/15 text-cream">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-cream/65">Office</p>
                    <p className="text-sm font-semibold text-cream">Vellore, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Zap, label: 'Quick reply' },
                { icon: ShieldCheck, label: 'No spam' },
                { icon: CheckCircle2, label: 'Human team' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-2xl border border-ink/10 bg-cream p-3.5 text-center shadow-soft">
                  <Icon className="mx-auto h-5 w-5 text-track" />
                  <p className="mt-1.5 text-[11px] font-bold text-ink">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-ink/10 bg-cream p-7 shadow-editorial sm:p-9 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-ink">Send us a note</h2>
            <p className="mt-1 text-sm text-ink-muted">We reply within one business day.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-3 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-3 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-ink-soft">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-2xl border border-ink/15 bg-chalk px-4 py-3 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="contact-message" className="text-xs font-semibold text-ink-soft">
                    Message
                  </label>
                  <span className="text-[11px] font-medium text-ink-muted tabular-nums">
                    {message.length}/1000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows="5"
                  maxLength={1000}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full resize-none rounded-2xl border border-ink/15 bg-chalk px-4 py-3 text-sm text-ink focus:border-track focus:bg-cream focus:outline-none"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={!name.trim() || !email.trim() || !message.trim()}
                className="w-full"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
}
