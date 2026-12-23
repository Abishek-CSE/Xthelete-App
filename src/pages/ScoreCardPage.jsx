import React, { useState } from 'react';
import { Minus, Plus, RotateCcw, Trophy } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import { classNames } from '../utils/formatters';

const SCORECARD_SPORTS = [
  { id: 'Badminton', target: 21, cap: 30, setsToWin: 2 },
  { id: 'Table Tennis', target: 11, cap: 99, setsToWin: 3 },
  { id: 'Tennis', target: 6, cap: 7, setsToWin: 2 },
];

export default function ScoreCardPage() {
  const [sport, setSport] = useState(SCORECARD_SPORTS[0]);
  const [p1Name, setP1Name] = useState('Player / Team A');
  const [p2Name, setP2Name] = useState('Player / Team B');
  const [score, setScore] = useState([0, 0]);
  const [sets, setSets] = useState([0, 0]);
  const [history, setHistory] = useState([]);

  const winner =
    sets[0] >= sport.setsToWin ? p1Name : sets[1] >= sport.setsToWin ? p2Name : null;

  const awardPoint = (playerIdx) => {
    if (winner) return;
    const next = [...score];
    next[playerIdx] += 1;
    const oppIdx = playerIdx === 0 ? 1 : 0;

    setHistory((h) => [...h, { score, sets }]);

    const wonSet =
      (next[playerIdx] >= sport.target && next[playerIdx] - next[oppIdx] >= 2) ||
      next[playerIdx] >= sport.cap;

    if (wonSet) {
      const nextSets = [...sets];
      nextSets[playerIdx] += 1;
      setSets(nextSets);
      setScore([0, 0]);
    } else {
      setScore(next);
    }
  };

  const subtractPoint = (playerIdx) => {
    if (score[playerIdx] === 0) return;
    const next = [...score];
    next[playerIdx] -= 1;
    setScore(next);
  };

  const undo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setScore(prev.score);
    setSets(prev.sets);
    setHistory((h) => h.slice(0, -1));
  };

  const resetMatch = (nextSport = sport) => {
    setSport(nextSport);
    setScore([0, 0]);
    setSets([0, 0]);
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-chalk pb-20">
      <section className="border-b border-ink/10 bg-linen/70 pt-28 pb-10 sm:pt-32">
        <Container>
          <SectionHeading
            eyebrow="Court-Side Tool"
            title="Live score"
            highlight="card."
            subtitle="Smooth touch-first scoring for Badminton, Table Tennis, and Tennis — with undo, sets, and instant winner detection."
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {SCORECARD_SPORTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => resetMatch(item)}
                className={classNames(
                  'rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300',
                  sport.id === item.id
                    ? 'bg-ink text-chalk shadow-sm'
                    : 'border border-ink/15 bg-cream text-ink-soft hover:text-ink'
                )}
              >
                {item.id}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <Container className="pt-10">
        {winner && (
          <div className="mb-6 flex items-center justify-center gap-3 rounded-[2rem] bg-forest px-6 py-5 text-center text-cream shadow-editorial animate-fade-slide">
            <Trophy className="h-6 w-6 text-[#F7B29F]" />
            <p className="font-serif text-3xl italic sm:text-4xl">Match Winner: {winner}</p>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { idx: 0, name: p1Name, setName: setP1Name, tone: 'forest' },
            { idx: 1, name: p2Name, setName: setP2Name, tone: 'track' },
          ].map(({ idx, name, setName, tone }) => (
            <div
              key={idx}
              className="flex flex-col rounded-[2rem] border border-ink/10 bg-cream p-6 shadow-editorial sm:p-8"
            >
              <div className="flex items-center justify-between gap-3">
                <label htmlFor={`player-name-${idx}`} className="sr-only">
                  Player {idx + 1} name
                </label>
                <input
                  id={`player-name-${idx}`}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-full border border-ink/12 bg-chalk px-4 py-2 font-display text-base font-bold text-ink focus:border-track focus:outline-none sm:text-lg"
                />
                <div className="shrink-0 rounded-2xl bg-linen px-4 py-2 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">Sets</p>
                  <p className="font-serif text-3xl leading-none text-ink tabular-nums">{sets[idx]}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => awardPoint(idx)}
                disabled={Boolean(winner)}
                className={classNames(
                  'my-5 flex h-36 w-full flex-col items-center justify-center rounded-[1.8rem] text-cream shadow-soft transition-all duration-200 ease-smooth active:scale-[0.97] sm:my-7 sm:h-56 disabled:opacity-55',
                  tone === 'forest' ? 'bg-forest hover:bg-forest-deep' : 'bg-track hover:bg-track-hover'
                )}
              >
                <span className="font-serif text-[5.2rem] leading-none tabular-nums sm:text-[8rem]">
                  {score[idx]}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.16em] opacity-85 sm:text-xs">
                  <Plus className="h-4 w-4" /> Tap to Score
                </span>
              </button>

              <button
                type="button"
                onClick={() => subtractPoint(idx)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-ink/15 py-2.5 text-xs font-semibold text-ink-soft transition hover:bg-linen hover:text-ink"
              >
                <Minus className="h-4 w-4" /> Deduct 1 Point
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={undo}
            disabled={history.length === 0}
            className="rounded-full border border-ink/20 bg-cream px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-chalk disabled:opacity-40"
          >
            Undo Last Point
          </button>
          <button
            type="button"
            onClick={() => resetMatch()}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-chalk transition hover:bg-track"
          >
            <RotateCcw className="h-4 w-4" /> Reset Match
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-ink-muted">
          {sport.id} rules: First to {sport.target} (win by 2{sport.cap < 99 ? `, cap ${sport.cap}` : ''}) · Best of{' '}
          {sport.setsToWin * 2 - 1} sets
        </p>
      </Container>
    </div>
  );
}
