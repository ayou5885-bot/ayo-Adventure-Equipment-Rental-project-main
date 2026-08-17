import { COLLECTION } from '@/data/content';

export default function Collection() {
  return (
    <section id="collection" className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="reveal mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-forest-700" />
              <span className="micro-label text-forest-700">03 — The Collection</span>
            </div>
            <h2 className="reveal display-xl text-charcoal-900 text-[clamp(2.5rem,6vw,5rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
              The collection.
            </h2>
          </div>
          <p className="reveal max-w-sm font-sans text-base leading-relaxed text-charcoal-500" style={{ ['--reveal-delay' as string]: '160ms' }}>
            Fictional rental products with fictional pricing. Real inspiration for
            your next trip.
          </p>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION.map((item, i) => (
            <article
              key={item.name}
              className="reveal group flex flex-col"
              style={{ ['--reveal-delay' as string]: `${(i % 3) * 100}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-charcoal-100">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal-900">
                  {item.category}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-charcoal-900 sm:text-2xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-charcoal-500">
                    {item.description}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="block font-display text-lg font-bold text-forest-700">
                    ${item.price}
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-charcoal-400">
                    / day
                  </span>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal-900 transition-colors duration-300 hover:text-forest-700"
              >
                Reserve
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
