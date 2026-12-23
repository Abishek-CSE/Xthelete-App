import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import Badge from '../components/ui/Badge';
import Modal from '../components/ui/Modal';
import SafeImage from '../components/ui/SafeImage';
import { NEWS_ARTICLES, NEWS_TABS } from '../data/news';
import { classNames } from '../utils/formatters';

export default function NewsPage() {
  const [tab, setTab] = useState('All');
  const [sport, setSport] = useState('All');
  const [activeArticle, setActiveArticle] = useState(null);

  const filtered = useMemo(() => {
    return NEWS_ARTICLES.filter((a) => {
      const matchesTab = tab === 'All' || a.type === tab;
      const matchesSport = sport === 'All' || a.sport === sport || a.sport === 'All';
      return matchesTab && matchesSport;
    });
  }, [tab, sport]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-chalk">
      <section className="border-b border-ink/10 bg-linen/70 pt-28 pb-12 sm:pt-32">
        <Container>
          <SectionHeading
            eyebrow="Sports Desk"
            title="Stories from the"
            highlight="circuit."
            subtitle="Recaps, athlete features, sponsorship guides, and organizer playbooks published by Xthlete."
          />
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {NEWS_TABS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  className={classNames(
                    'rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300',
                    tab === item
                      ? 'bg-ink text-chalk shadow-sm'
                      : 'border border-ink/15 bg-cream text-ink-soft hover:text-ink'
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
            <select
              aria-label="Filter articles by sport"
              value={sport}
              onChange={(e) => setSport(e.target.value)}
              className="w-fit rounded-full border border-ink/15 bg-cream px-4 py-2 text-xs font-bold text-ink focus:border-track focus:outline-none"
            >
              <option value="All">All Sports</option>
              <option value="Badminton">Badminton</option>
              <option value="Football">Football</option>
              <option value="Pickleball">Pickleball</option>
            </select>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {featured && (
          <article
            onClick={() => setActiveArticle(featured)}
            className="group mb-10 grid cursor-pointer overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-editorial transition-all duration-500 ease-smooth hover:-translate-y-1 lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] bg-ink lg:col-span-6 lg:aspect-auto">
              <SafeImage
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="track">{featured.type}</Badge>
                <Badge tone="slate">{featured.sport}</Badge>
              </div>
              <h2 className="mt-4 font-serif text-3xl italic leading-tight text-ink sm:text-4xl lg:text-[2.7rem]">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between text-xs font-semibold text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  {featured.author} · {featured.date} · <Clock className="h-3.5 w-3.5" /> {featured.readTime}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-track">
                  Read <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </article>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-soft transition-all duration-500 ease-smooth hover:-translate-y-1.5 hover:shadow-editorial"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <Badge tone="forest-soft">{article.type}</Badge>
                  <span className="text-[11px] font-semibold text-ink-muted">{article.date}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                  {article.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{article.excerpt}</p>
                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-3 text-xs font-semibold text-ink-muted">
                  <span>{article.readTime}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-track">
                    Read story <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <Modal
        isOpen={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.type || 'Story'}
        subtitle={activeArticle ? `${activeArticle.author} · ${activeArticle.date} · ${activeArticle.readTime}` : ''}
        maxWidth="max-w-2xl"
      >
        {activeArticle && (
          <div>
            <div className="aspect-[16/9] overflow-hidden rounded-2xl bg-ink">
              <SafeImage
                src={activeArticle.image}
                alt={activeArticle.title}
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-5 font-serif text-3xl italic leading-tight text-ink sm:text-4xl">
              {activeArticle.title}
            </h3>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
              <p>{activeArticle.excerpt}</p>
              <p>
                Across South India, academies and independent organizers are adopting digital
                tournaments to deliver pro-level experiences to local athletes. Verified match
                histories ensure every win counts toward transparent Xthlete Rankings and helps
                sponsors spot rising talent faster.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
