import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY } from '@/data/content';

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((p) => (p === null ? p : (p + 1) % GALLERY.length));
      if (e.key === 'ArrowLeft') setLightbox((p) => (p === null ? p : (p - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox]);

  return (
    <section className="bg-cream py-24 sm:py-32">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="reveal mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-forest-700" />
              <span className="micro-label text-forest-700">07 — Gallery</span>
            </div>
            <h2 className="reveal display-xl text-charcoal-900 text-[clamp(2.5rem,6vw,5rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
              The wild,
              <br />
              framed.
            </h2>
          </div>
          <p className="reveal max-w-xs font-sans text-sm leading-relaxed text-charcoal-500" style={{ ['--reveal-delay' as string]: '160ms' }}>
            Click any frame to expand. Use arrow keys to move through the set.
          </p>
        </div>

        {/* Asymmetric masonry-style grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:[grid-auto-rows:240px]">
          {GALLERY.map((img, i) => (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`reveal-scale group relative block overflow-hidden bg-charcoal-100 ${
                img.span === 'tall'
                  ? 'row-span-2'
                  : img.span === 'wide'
                    ? 'lg:col-span-2'
                    : ''
              }`}
              style={{ ['--reveal-delay' as string]: `${(i % 4) * 90}ms` }}
              aria-label={`Open image: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal-900/0 transition-colors duration-500 group-hover:bg-charcoal-900/25" />
              <span className="absolute bottom-3 left-3 font-sans text-[10px] uppercase tracking-[0.2em] text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                View
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal-900/95 p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-5 top-5 text-cream/70 transition-colors hover:text-cream"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={28} strokeWidth={1.5} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 font-display text-3xl text-cream/50 transition-colors hover:text-cream sm:left-8"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? p : (p - 1 + GALLERY.length) % GALLERY.length));
            }}
            aria-label="Previous"
          >
            ←
          </button>
          <img
            src={GALLERY[lightbox].src}
            alt={GALLERY[lightbox].alt}
            className="max-h-[85vh] max-w-[90vw] object-contain animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 font-display text-3xl text-cream/50 transition-colors hover:text-cream sm:right-8"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p === null ? p : (p + 1) % GALLERY.length));
            }}
            aria-label="Next"
          >
            →
          </button>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans text-[11px] uppercase tracking-[0.2em] text-cream/50">
            {lightbox + 1} / {GALLERY.length}
          </span>
        </div>
      )}
    </section>
  );
}
