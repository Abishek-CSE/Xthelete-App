import React from 'react';
import { BarChart3, ShieldCheck, Zap } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import SafeImage from '../ui/SafeImage';
import Reveal from '../shared/Reveal';

const CHAPTERS = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'Verified Tournaments',
    body: 'Every venue, draw, and prize pool is reviewed for authenticity — so players step onto the court with complete trust and zero surprises.',
  },
  {
    num: '02',
    icon: Zap,
    title: 'Effortless Digital Entry',
    body: 'Register in seconds, receive instant receipts, and get automated match fixtures sent straight to your phone.',
  },
  {
    num: '03',
    icon: BarChart3,
    title: 'Match-Backed Analytics',
    body: 'Every win feeds into your Xthlete Profile — tracking streaks, titles, and point movements sponsors actually trust.',
  },
];

export default function WhyChooseXthlete() {
  return (
    <section className="bg-chalk py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Left */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              eyebrow="Our Manifesto"
              title="Every athlete deserves a"
              highlight="fair stage."
              subtitle="Built from 15+ years of competitive Indian badminton to turn local grit into lasting sporting careers."
            />

            <blockquote className="mt-8 rounded-[2rem] bg-forest p-6 text-cream shadow-editorial sm:p-8">
              <p className="font-serif text-2xl italic leading-snug sm:text-[1.7rem]">
                “We’re not just building a platform — we’re creating a movement that empowers
                athletes to take control of their sporting journey.”
              </p>
              <footer className="mt-5 flex items-center gap-3 border-t border-cream/15 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-track text-xs font-extrabold text-cream">
                  SP
                </div>
                <div>
                  <p className="text-sm font-bold text-cream">Surya Prasad</p>
                  <p className="text-xs text-cream/70">Founder & CEO · National-Level Shuttler</p>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* Right Scrolling Chapters */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-ink shadow-editorial">
                <div className="aspect-[16/9]">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=80"
                    alt="Athletes competing together"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            {CHAPTERS.map(({ num, icon: Icon, title, body }, idx) => (
              <Reveal key={num} delay={idx * 70}>
                <div className="group flex flex-col gap-4 rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-1 hover:border-track/40 hover:shadow-editorial sm:flex-row sm:items-start sm:p-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linen text-ink transition-colors duration-300 group-hover:bg-track group-hover:text-cream">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-track">
                      Pillar {num}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-ink">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">{body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
