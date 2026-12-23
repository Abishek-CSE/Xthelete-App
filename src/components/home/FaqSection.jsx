import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { FAQS } from '../../data/testimonials';
import { classNames } from '../../utils/formatters';

export default function FaqSection() {
  const [openNum, setOpenNum] = useState('01');

  return (
    <section className="bg-chalk py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions,"
              highlight="answered."
              subtitle="Everything you need to know about verified tournaments, Xthlete Profiles, rankings, and sponsorships."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact" variant="dark" size="md">
                Contact Support
              </Button>
              <Button
                href="https://wa.me/919150397122"
                target="_blank"
                rel="noreferrer"
                variant="outline"
                size="md"
              >
                WhatsApp Us
              </Button>
            </div>
          </div>

          <div className="divide-y divide-ink/12 border-y border-ink/12 lg:col-span-7">
            {FAQS.map((faq) => {
              const isOpen = openNum === faq.num;
              return (
                <div key={faq.num}>
                  <button
                    type="button"
                    onClick={() => setOpenNum(isOpen ? null : faq.num)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition sm:py-6"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={classNames(
                          'font-serif text-2xl italic tabular-nums transition-colors',
                          isOpen ? 'text-track' : 'text-ink-muted'
                        )}
                      >
                        {faq.num}
                      </span>
                      <span className="font-display text-lg font-bold text-ink sm:text-xl">
                        {faq.question}
                      </span>
                    </div>
                    <span
                      className={classNames(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-smooth',
                        isOpen
                          ? 'rotate-45 border-track bg-track text-cream'
                          : 'border-ink/15 text-ink'
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Buttery-smooth CSS grid row accordion */}
                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="pb-6 pl-10 pr-6 text-sm leading-relaxed text-ink-muted sm:pl-14 sm:text-[15px]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
