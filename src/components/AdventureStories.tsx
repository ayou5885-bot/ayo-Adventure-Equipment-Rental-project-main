import { STORIES } from '@/data/content';

export default function AdventureStories() {
  return (
    <section id="stories" className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="reveal mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-forest-700" />
            <span className="micro-label text-forest-700">05 — Stories</span>
          </div>
          <h2 className="reveal display-xl text-charcoal-900 text-[clamp(2.5rem,6vw,5rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
            Adventure stories.
          </h2>
          <p className="reveal mt-6 max-w-xl font-sans text-base leading-relaxed text-charcoal-500" style={{ ['--reveal-delay' as string]: '160ms' }}>
            Fictional field reports from trips that could happen. Written to be
            felt, not booked.
          </p>
        </div>

        {/* Stories */}
        <div className="flex flex-col gap-20 lg:gap-28">
          {STORIES.map((story, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={i}
                className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 ${
                  reversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Image */}
                <div className="reveal-scale relative aspect-[4/5] overflow-hidden bg-charcoal-100 lg:col-span-7 lg:aspect-[16/11]">
                  <img
                    src={story.image}
                    alt={story.headline.replace(/\n/g, ' ')}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Text */}
                <div className="flex flex-col justify-center lg:col-span-5">
                  <span className="reveal micro-label text-sand-600">{story.kicker}</span>
                  <h3
                    className="reveal mt-5 font-display font-extrabold tracking-tight text-charcoal-900 whitespace-pre-line text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.95]"
                    style={{ ['--reveal-delay' as string]: '100ms' }}
                  >
                    {story.headline}
                  </h3>
                  <p
                    className="reveal mt-6 font-sans text-base leading-relaxed text-charcoal-500"
                    style={{ ['--reveal-delay' as string]: '180ms' }}
                  >
                    {story.excerpt}
                  </p>
                  <a
                    href="#stories"
                    className="reveal mt-7 inline-flex w-fit items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-forest-700 transition-all duration-300 hover:gap-4"
                    style={{ ['--reveal-delay' as string]: '240ms' }}
                  >
                    Read Story →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
