import React from 'react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import SafeImage from '../ui/SafeImage';
import { GALLERY_MOMENTS } from '../../data/sports';

export default function BestMoments() {
  const track = [...GALLERY_MOMENTS, ...GALLERY_MOMENTS];

  return (
    <section className="overflow-hidden bg-chalk py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact Sheet"
          title="Best"
          highlight="moments."
          subtitle="Captured courtside across Chennai, Coimbatore, Bengaluru & Vellore."
          align="center"
        />
      </Container>

      <div className="mask-fade-x mt-12 overflow-hidden py-4">
        <div className="marquee-track flex w-max animate-marquee items-center gap-6 px-4">
          {track.map((moment, idx) => (
            <figure
              key={`${moment.id}-${idx}`}
              className={`group w-72 shrink-0 overflow-hidden rounded-[2rem] border border-ink/10 bg-cream p-2.5 shadow-editorial transition-transform duration-500 ease-smooth hover:rotate-0 hover:-translate-y-2 sm:w-80 ${
                idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-ink">
                <SafeImage
                  src={moment.image}
                  alt={moment.title}
                  fallbackLabel={moment.sport}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                <span className="truncate font-display text-sm font-bold text-ink">
                  {moment.title}
                </span>
                <span className="shrink-0 font-serif text-sm italic text-track">{moment.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
