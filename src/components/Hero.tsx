import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import { IMAGES } from '@/data/content';

export default function Hero() {
  const imgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useMouseParallax((x, y) => {
    if (imgRef.current) {
      imgRef.current.style.transform = `scale(1.08) translate(${x * -14}px, ${y * -10}px)`;
    }
    if (titleRef.current) {
      titleRef.current.style.transform = `translate(${x * 6}px, ${y * 4}px)`;
    }
  });

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-charcoal-900">
      {/* Background image */}
      <div ref={imgRef} className="absolute inset-0 will-change-transform">
        <img
          src={IMAGES.hero}
          alt={IMAGES.heroAlt}
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/50 via-charcoal-900/25 to-charcoal-900/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-12 pt-32 sm:px-8 lg:px-12">
        {/* Top label */}
        <div className="flex items-center justify-between">
          <span className="animate-fade-in font-sans text-[11px] uppercase tracking-[0.3em] text-cream/70">
            Est. 2024 — Fictional
          </span>
          <span className="animate-fade-in font-sans text-[11px] uppercase tracking-[0.3em] text-cream/70">
            47.6°N / 13.2°E
          </span>
        </div>

        {/* Main */}
        <div className="max-w-5xl">
          <div className="mb-6 flex items-center gap-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
            <span className="h-px w-12 bg-sand-400" />
            <span className="font-sans text-[11px] uppercase tracking-[0.3em] text-sand-300">
              Premium Outdoor Rental
            </span>
          </div>

          <h1
            ref={titleRef}
            className="display-xl text-cream animate-fade-up will-change-transform"
            style={{ animationDelay: '300ms' }}
          >
            <span className="block text-[clamp(3.5rem,12vw,11rem)]">AYO</span>
            <span className="mt-2 block font-display text-[clamp(1.1rem,3.4vw,2.6rem)] font-semibold tracking-tight text-cream/90">
              GO FURTHER. CARRY LESS.
            </span>
          </h1>

          <p
            className="mt-8 max-w-xl font-sans text-base leading-relaxed text-cream/80 animate-fade-up sm:text-lg"
            style={{ animationDelay: '500ms' }}
          >
            Premium outdoor equipment for people who would rather experience the
            adventure than own all the gear.
          </p>

          <div
            className="mt-10 flex flex-col gap-4 animate-fade-up sm:flex-row sm:items-center"
            style={{ animationDelay: '700ms' }}
          >
            <a
              href="#gear"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-sand-400 px-8 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-charcoal-900 transition-all duration-300 hover:bg-cream"
            >
              Explore The Gear
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#how-it-works"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-cream/30 px-8 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:border-cream hover:bg-cream/10"
            >
              How It Works
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="flex items-center justify-center gap-3 self-center animate-fade-in" style={{ animationDelay: '1100ms' }}>
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-cream/50">Scroll</span>
          <div className="relative h-10 w-px overflow-hidden bg-cream/20">
            <span className="absolute left-0 top-0 h-3 w-px bg-sand-400 animate-scroll-hint" />
          </div>
          <ArrowDown size={14} className="text-cream/40" />
        </div>
      </div>
    </section>
  );
}
