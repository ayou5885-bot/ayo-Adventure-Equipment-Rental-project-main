import { STATS, IMAGES } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        {/* Story */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="reveal mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-forest-700" />
              <span className="micro-label text-forest-700">08 — About</span>
            </div>
            <h2 className="reveal display-xl text-charcoal-900 text-[clamp(2rem,5vw,4.5rem)] leading-[1.05]" style={{ ['--reveal-delay' as string]: '80ms' }}>
              We believe gear should get you out there —
              <span className="text-forest-700"> not keep you indoors.</span>
            </h2>
            <div className="reveal mt-8 max-w-xl space-y-5 font-sans text-base leading-relaxed text-charcoal-500" style={{ ['--reveal-delay' as string]: '160ms' }}>
              <p>
                AYO is a fictional outdoor equipment rental brand built around a
                simple idea: the best adventures are not owned. They are borrowed,
                lived in for a weekend, and returned.
              </p>
              <p>
                We exist to make exploration easier by giving people access to
                quality equipment without the cost, storage or maintenance that
                ownership demands. You bring the route. We bring the kit.
              </p>
              <p className="font-sans text-sm italic text-charcoal-400">
                AYO is a concept brand created for demonstration purposes. All
                products, prices, stories and statistics are fictional.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5">
            <div className="reveal-scale relative aspect-[4/5] overflow-hidden bg-charcoal-100">
              <img
                src={IMAGES.about}
                alt="A lone backpacker hiking through a dense autumn forest"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden border border-charcoal-200 bg-charcoal-200 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal flex flex-col gap-2 bg-cream p-8 text-center sm:p-10"
              style={{ ['--reveal-delay' as string]: `${i * 100}ms` }}
            >
              <span className="font-display text-4xl font-extrabold tracking-tight text-forest-700 sm:text-5xl">
                {stat.value}
              </span>
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-charcoal-500">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
        <p className="reveal mt-5 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-charcoal-400">
          Fictional demo statistics — for illustration only
        </p>
      </div>
    </section>
  );
}
