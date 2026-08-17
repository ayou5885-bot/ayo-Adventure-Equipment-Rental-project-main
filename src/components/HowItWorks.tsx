import { STEPS } from '@/data/content';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-charcoal-900 py-24 text-cream sm:py-32">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="reveal mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-sand-400" />
            <span className="micro-label text-sand-300">04 — The Process</span>
          </div>
          <h2 className="reveal display-xl text-[clamp(2.5rem,6vw,5rem)] text-cream" style={{ ['--reveal-delay' as string]: '80ms' }}>
            Four steps
            <br />
            to the wild.
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="reveal group relative bg-charcoal-900 p-8 transition-colors duration-500 hover:bg-charcoal-800 sm:p-10"
              style={{ ['--reveal-delay' as string]: `${i * 120}ms` }}
            >
              <span className="font-display text-6xl font-extrabold text-cream/10 transition-colors duration-500 group-hover:text-sand-400/40 sm:text-7xl">
                {step.number}
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-cream sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-cream/60">
                {step.description}
              </p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-sand-400 transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="reveal mt-12 flex flex-col items-start justify-between gap-6 border-t border-cream/10 pt-8 sm:flex-row sm:items-center">
          <p className="font-sans text-sm text-cream/50">
            No deposits on imagination. No backend. Just a clear path from idea to trailhead.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full bg-sand-400 px-7 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal-900 transition-all duration-300 hover:bg-cream"
          >
            Start your rental →
          </a>
        </div>
      </div>
    </section>
  );
}
