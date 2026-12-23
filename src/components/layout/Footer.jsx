import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Container from '../ui/Container';

const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Tournaments', to: '/tournaments' },
      { label: 'Rankings', to: '/rankings' },
      { label: 'Live Score Card', to: '/scorecard' },
      { label: 'Sports Desk', to: '/news' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Founder', to: '/about#founder' },
      { label: 'Careers', to: '/contact?topic=careers' },
      { label: 'Contact Support', to: '/contact' },
    ],
  },
  {
    title: 'Partnerships',
    links: [
      { label: 'Host a Tournament', to: '/organizers' },
      { label: 'Brand Sponsorships', to: '/organizers#sponsors' },
      { label: 'Academy Onboarding', to: '/organizers#features' },
      { label: 'Submit a Review', to: '/contact?topic=review' },
    ],
  },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/xthlete_india' },
  { label: 'X / Twitter', href: 'https://x.com/xthletei' },
  { label: 'Facebook', href: 'https://www.facebook.com/xthlete.india' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/xthlete/' },
  { label: 'WhatsApp', href: 'https://wa.me/919150397122' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-chalk">
      {/* Bold Sports-Broadcast CTA Banner */}
      <div className="bg-gradient-to-r from-[#FF3B5C] to-[#E11D48] text-white speed-stripes">
        <Container className="py-10 sm:py-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <h2 className="font-serif text-4xl font-extrabold italic uppercase leading-none sm:text-5xl">
              Step onto the court{' '}
              <span className="text-[#FFB703]">verified.</span>
            </h2>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/tournaments"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                Browse Tournaments
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/organizers"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0B132B] transition hover:bg-[#FFB703]"
              >
                Host an Event
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <Container className="pt-16 pb-28 lg:pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-sm font-serif text-2xl italic leading-snug text-chalk/90 sm:text-3xl">
              “Empowering grassroots athletes, academies & sponsors across India.”
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-chalk/70">
              <a href="mailto:xthlete.in@gmail.com" className="inline-flex items-center gap-2.5 transition hover:text-track">
                <Mail className="h-4 w-4 text-track" />
                xthlete.in@gmail.com
              </a>
              <a
                href="https://wa.me/919150397122"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 transition hover:text-track"
              >
                <Phone className="h-4 w-4 text-track" />
                +91 91503 97122
              </a>
              <span className="inline-flex items-center gap-2.5 text-chalk/60">
                <MapPin className="h-4 w-4 text-track" />
                Vellore, Tamil Nadu, India
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-chalk/15 px-3.5 py-1.5 text-xs font-medium text-chalk/75 transition hover:border-track hover:bg-track hover:text-cream"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-track">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-chalk/70 transition hover:text-chalk hover:translate-x-0.5 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="mt-14 select-none overflow-hidden border-t border-chalk/10 pt-6">
          <p className="text-center font-display text-[clamp(3.6rem,15.5vw,13rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.04em] text-chalk/[0.08]">
            XTHLETE<span className="text-track/60">.</span>
          </p>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-2 text-xs text-chalk/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Xthlete Sports Intelligence Pvt. Ltd.</p>
          <p>Built for Indian Athletics • xthlete.in</p>
        </div>
      </Container>
    </footer>
  );
}
