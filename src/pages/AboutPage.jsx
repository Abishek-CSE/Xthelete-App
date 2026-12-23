import React from 'react';
import { Award, ExternalLink, HeartHandshake, ShieldCheck, Target, Users } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';

const CORE_VALUES = [
  {
    num: '01',
    icon: Target,
    title: 'Empowerment',
    desc: 'Giving every athlete from grassroots towns to metro cities the tools and visibility to own their career.',
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Transparency',
    desc: 'Verified tournaments, honest prize pools, and match-backed ranking formulas anyone can trust.',
  },
  {
    num: '03',
    icon: Users,
    title: 'Community',
    desc: 'Connecting players, parents, coaches, academies, and sponsors inside one supportive ecosystem.',
  },
  {
    num: '04',
    icon: Award,
    title: 'Excellence',
    desc: 'Raising the bar for grassroots tournament organization, digital fixtures, and athlete recognition.',
  },
];

export default function AboutPage() {
  const { openAuth } = useApp();

  return (
    <div className="min-h-screen bg-chalk">
      <section className="border-b border-ink/10 bg-linen/70 pt-28 pb-16 sm:pt-32 sm:pb-24">
        <Container>
          <SectionHeading
            eyebrow="About Xthlete"
            title="Helping athletes build"
            highlight="successful careers."
            subtitle="Born on the courts of Vellore to bridge the gap between grassroots talent and real sporting opportunity across India."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" onClick={() => openAuth('signup')}>
              Create My Profile
            </Button>
            <Button href="#founder" variant="outline" size="lg">
              Meet Our Founder
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                label: 'Our Mission',
                title: 'Make sports accessible & rewarding.',
                body: 'Through verified tournaments, instant digital entries, and Xthlete Sponsor Connect, we turn grassroots passion into recognized sporting careers.',
              },
              {
                label: 'Our Vision',
                title: 'Unify India’s sports ecosystem.',
                body: 'One trusted digital home where every match played at a local academy contributes to a lifelong verified sports identity.',
              },
              {
                label: 'Our Story',
                title: 'Built by a national player.',
                body: 'Founded by a national-level badminton player who lived the challenge of finding verified tournaments, tracking progress, and winning brand support.',
              },
            ].map((item) => (
              <div key={item.label} className="rounded-[2rem] border border-ink/10 bg-cream p-7 shadow-soft">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-track">
                  {item.label}
                </p>
                <h2 className="mt-3 font-serif text-3xl italic leading-tight text-ink">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-ink/10 bg-linen/70 py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our Core" title="What defines" highlight="Xthlete." />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map(({ num, icon: Icon, title, desc }) => (
              <div key={num} className="rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-cream">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-3xl italic text-ink/25">{num}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="founder" className="py-16 sm:py-24">
        <Container size="narrow">
          <div className="overflow-hidden rounded-[2.5rem] bg-forest p-8 text-cream shadow-editorial sm:p-12">
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="flex flex-col items-center md:col-span-4">
                <div className="flex h-36 w-36 items-center justify-center rounded-[2rem] bg-track font-serif text-6xl italic text-cream shadow-track">
                  SP
                </div>
                <div className="mt-5 flex gap-2.5">
                  <a
                    href="https://www.instagram.com/suryaxthlete/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-cream/30 px-3.5 py-1.5 text-xs font-semibold text-cream/90 transition hover:bg-cream hover:text-forest"
                  >
                    Instagram <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/surya-prasad-93b3292b0/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-cream/30 px-3.5 py-1.5 text-xs font-semibold text-cream/90 transition hover:bg-cream hover:text-forest"
                  >
                    LinkedIn <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F7B29F]">
                  <HeartHandshake className="h-4 w-4" /> Founder & CEO
                </p>
                <h2 className="mt-2 font-serif text-5xl italic leading-none sm:text-6xl">
                  Surya Prasad
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-base">
                  A National-Level Badminton Player with over 15 years immersed in the world of sport,
                  he brings deep lived experience into athlete development. Surya founded Xthlete to
                  bridge the gap between talent and opportunity — helping athletes grow, gain
                  visibility, and earn the support they truly deserve.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['15+ Years in Sports', 'National-Level Player', 'Vellore, Tamil Nadu'].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-cream/25 bg-cream/10 px-3.5 py-1.5 text-xs font-semibold text-cream"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
