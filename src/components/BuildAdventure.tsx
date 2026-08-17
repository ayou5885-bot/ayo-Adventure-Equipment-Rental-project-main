import { useState } from 'react';
import { ADVENTURES } from '@/data/content';

export default function BuildAdventure() {
  const [active, setActive] = useState(0);
  const current = ADVENTURES[active];

  return (
    <section id="adventures" className="relative overflow-hidden bg-forest-800 py-24 text-cream sm:py-32">
      {/* subtle texture overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle_at_30%_20%,#fff_0%,transparent_50%)]" />

      <div className="container-wide relative">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <div className="reveal mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-sand-400" />
            <span className="micro-label text-sand-300">02 — Build It</span>
          </div>
          <h2 className="reveal display-xl text-[clamp(2.5rem,6vw,5rem)] text-cream" style={{ ['--reveal-delay' as string]: '80ms' }}>
            Build your
            <br />
            adventure.
          </h2>
          <p className="reveal mt-6 max-w-xl font-sans text-base leading-relaxed text-cream/70" style={{ ['--reveal-delay' as string]: '160ms' }}>
            Choose a trip type and we will show you the curated kit. This is a
            visual preview — no booking, no backend, just inspiration.
          </p>
        </div>

        {/* Tabs */}
        <div className="reveal mb-10 flex flex-wrap gap-3" style={{ ['--reveal-delay' as string]: '200ms' }}>
          {ADVENTURES.map((adv, i) => (
            <button
              key={adv.id}
              onClick={() => setActive(i)}
              className={`rounded-full border px-5 py-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                active === i
                  ? 'border-sand-400 bg-sand-400 text-charcoal-900'
                  : 'border-cream/20 text-cream/70 hover:border-cream/50 hover:text-cream'
              }`}
            >
              {adv.label}
            </button>
          ))}
        </div>

        {/* Active panel */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <div className="reveal-scale relative aspect-[4/5] overflow-hidden bg-forest-900 sm:aspect-[4/3]">
            <img
              key={current.id}
              src={current.image}
              alt={current.label}
              loading="lazy"
              className="h-full w-full object-cover animate-scale-in"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <span className="micro-label text-sand-300">{current.label}</span>
            </div>
          </div>

          {/* Gear list */}
          <div className="flex flex-col justify-center">
            <p className="font-sans text-lg leading-relaxed text-cream/80">
              {current.blurb}
            </p>
            <div className="mt-8 h-px w-full bg-cream/15" />
            <ul className="divide-y divide-cream/10">
              {current.gear.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center justify-between py-4 animate-fade-up"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <span className="font-display text-xl font-semibold text-cream sm:text-2xl">
                    {item}
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream/40">
                    Included
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-cream px-7 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal-900 transition-all duration-300 hover:bg-sand-400"
            >
              Inquire about this trip →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
