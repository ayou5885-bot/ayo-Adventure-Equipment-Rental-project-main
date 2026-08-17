import { Tent, Package, ShieldCheck, Compass } from 'lucide-react';
import { BENEFITS } from '@/data/content';

const ICONS: Record<string, typeof Tent> = {
  Tent,
  Package,
  ShieldCheck,
  Compass,
};

export default function WhyAYO() {
  return (
    <section className="bg-forest-50 py-24 sm:py-32">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div className="reveal mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-forest-700" />
            <span className="micro-label text-forest-700">06 — Why AYO</span>
          </div>
          <h2 className="reveal display-xl text-charcoal-900 text-[clamp(2.5rem,6vw,5rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
            Why go with us.
          </h2>
        </div>

        {/* Varied layout: first two stacked large, last two in a row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Benefit 1 — large */}
          <div
            className="reveal group flex flex-col justify-between gap-8 bg-charcoal-900 p-8 text-cream sm:p-10 lg:col-span-7"
            style={{ ['--reveal-delay' as string]: '0ms' }}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-5xl font-extrabold text-cream/15">01</span>
              {(() => {
                const Icon = ICONS[BENEFITS[0].icon];
                return <Icon size={32} className="text-sand-400" strokeWidth={1.5} />;
              })()}
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{BENEFITS[0].title}</h3>
              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-cream/60">
                {BENEFITS[0].description}
              </p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div
            className="reveal group flex flex-col justify-between gap-8 border border-charcoal-200 bg-cream p-8 sm:p-10 lg:col-span-5"
            style={{ ['--reveal-delay' as string]: '100ms' }}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-5xl font-extrabold text-charcoal-900/10">02</span>
              {(() => {
                const Icon = ICONS[BENEFITS[1].icon];
                return <Icon size={32} className="text-forest-700" strokeWidth={1.5} />;
              })()}
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-charcoal-900 sm:text-3xl">
                {BENEFITS[1].title}
              </h3>
              <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-charcoal-500">
                {BENEFITS[1].description}
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div
            className="reveal group flex flex-col justify-between gap-8 border border-charcoal-200 bg-cream p-8 sm:p-10 lg:col-span-5"
            style={{ ['--reveal-delay' as string]: '180ms' }}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-5xl font-extrabold text-charcoal-900/10">03</span>
              {(() => {
                const Icon = ICONS[BENEFITS[2].icon];
                return <Icon size={32} className="text-forest-700" strokeWidth={1.5} />;
              })()}
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-charcoal-900 sm:text-3xl">
                {BENEFITS[2].title}
              </h3>
              <p className="mt-3 max-w-sm font-sans text-sm leading-relaxed text-charcoal-500">
                {BENEFITS[2].description}
              </p>
            </div>
          </div>

          {/* Benefit 4 — large accent */}
          <div
            className="reveal group flex flex-col justify-between gap-8 bg-sand-400 p-8 text-charcoal-900 sm:p-10 lg:col-span-7"
            style={{ ['--reveal-delay' as string]: '260ms' }}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-5xl font-extrabold text-charcoal-900/15">04</span>
              {(() => {
                const Icon = ICONS[BENEFITS[3].icon];
                return <Icon size={32} className="text-charcoal-900" strokeWidth={1.5} />;
              })()}
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{BENEFITS[3].title}</h3>
              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-charcoal-800/80">
                {BENEFITS[3].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
