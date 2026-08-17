import { GEAR_CATEGORIES } from '@/data/content';

export default function FeaturedGear() {
  return (
    <section id="gear" className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="reveal mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-forest-700" />
              <span className="micro-label text-forest-700">01 — The Gear</span>
            </div>
            <h2 className="reveal display-xl text-charcoal-900 text-[clamp(2.5rem,6vw,5rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
              Equipment for
              <br />
              the way out.
            </h2>
          </div>
          <p className="reveal max-w-sm font-sans text-base leading-relaxed text-charcoal-500 md:text-right" style={{ ['--reveal-delay' as string]: '160ms' }}>
            Everything you need. Nothing you don't. Six categories of carefully
            selected, trip-ready equipment.
          </p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GEAR_CATEGORIES.map((cat, i) => {
            const isLarge = i === 0 || i === 5;
            return (
              <a
                key={cat.name}
                href="#collection"
                className={`reveal group relative block overflow-hidden bg-charcoal-900 ${
                  isLarge ? 'lg:col-span-2 lg:row-span-1' : ''
                }`}
                style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
              >
                <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[3/2] lg:aspect-[16/11]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-90 transition-all duration-[1.2s] ease-out group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/85 via-charcoal-900/10 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="micro-label text-sand-300">{cat.count}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream transition-all duration-300 group-hover:border-sand-400 group-hover:bg-sand-400 group-hover:text-charcoal-900">
                      →
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-bold text-cream sm:text-4xl">
                    {cat.name}
                  </h3>
                  <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-cream/70 transition-all duration-500 group-hover:text-cream/90">
                    {cat.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
