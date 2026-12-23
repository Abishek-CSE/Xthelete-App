import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { TESTIMONIALS } from '../../data/testimonials';
import { classNames } from '../../utils/formatters';

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section className="border-y border-ink/10 bg-linen/70 py-20 sm:py-28">
      <Container size="narrow">
        <SectionHeading
          eyebrow="Wall of Love"
          title="Voices from the"
          highlight="court."
          align="center"
        />

        {/* Editorial Spotlight Pull-Quote */}
        <div className="mt-12 rounded-[2.5rem] border border-ink/10 bg-cream p-8 text-center shadow-editorial sm:p-12 lg:p-14">
          <div key={current.id} className="animate-fade-slide">
            <p className="mx-auto max-w-2xl font-serif text-2xl italic leading-snug text-ink sm:text-4xl">
              “{current.quote}”
            </p>
            <div className="mt-8 flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-sm font-bold text-cream">
                {current.initials}
              </div>
              <p className="font-display text-base font-bold text-ink">{current.name}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-track">
                {current.role} · {current.city}
              </p>
            </div>
          </div>

          {/* Interactive Controls & Selector Dots */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-chalk"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap justify-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Read quote from ${item.name}`}
                  className={classNames(
                    'rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300',
                    idx === active
                      ? 'bg-ink text-chalk shadow-sm'
                      : 'bg-linen text-ink-muted hover:text-ink'
                  )}
                >
                  {item.initials}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink hover:bg-ink hover:text-chalk"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
