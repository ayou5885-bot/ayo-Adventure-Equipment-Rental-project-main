import { IMAGES } from '@/data/content';

export default function FinalCta() {
  return (
    <section className="relative h-[80svh] min-h-[520px] w-full overflow-hidden bg-charcoal-900">
      <div className="absolute inset-0">
        <img
          src={IMAGES.finalCta}
          alt="Dramatic mountain landscape with rugged peaks and cloudy sky"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/40 to-charcoal-900/60" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="reveal mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-sand-400" />
          <span className="micro-label text-sand-300">Your Turn</span>
          <span className="h-px w-10 bg-sand-400" />
        </div>
        <h2 className="reveal display-xl text-cream text-[clamp(2.5rem,7vw,6rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
          Your next adventure
          <br />
          is waiting.
        </h2>
        <p className="reveal mt-6 max-w-md font-sans text-base leading-relaxed text-cream/75" style={{ ['--reveal-delay' as string]: '160ms' }}>
          Choose your route. We&apos;ll handle the gear.
        </p>
        <a
          href="#collection"
          className="reveal mt-10 inline-flex items-center gap-3 rounded-full bg-sand-400 px-9 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-charcoal-900 transition-all duration-300 hover:bg-cream"
          style={{ ['--reveal-delay' as string]: '240ms' }}
        >
          Explore The Collection →
        </a>
      </div>
    </section>
  );
}
