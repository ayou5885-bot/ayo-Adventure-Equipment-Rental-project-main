import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-charcoal-900/70 backdrop-blur-xl py-3 shadow-[0_1px_0_0_rgba(255,255,255,0.06)]'
            : 'bg-transparent py-6'
        }`}
      >
        <nav className="container-wide flex items-center justify-between">
          <a
            href="#top"
            className={`font-display text-2xl font-extrabold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-cream' : 'text-cream'
            }`}
            aria-label="AYO home"
          >
            AYO
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative font-sans text-[13px] font-medium tracking-wide text-cream/80 transition-colors duration-300 hover:text-cream"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-sand-400 transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden rounded-full border border-cream/30 px-5 py-2.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:border-sand-400 hover:bg-sand-400 hover:text-charcoal-900 sm:inline-block"
            >
              Rent Your Gear
            </a>
            <button
              onClick={() => setOpen(true)}
              className="text-cream lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={26} strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile fullscreen menu */}
      <div
        className={`fixed inset-0 z-[60] bg-charcoal-900 transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-2xl font-extrabold text-cream">AYO</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-cream">
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="mt-8 flex flex-col px-6">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline justify-between border-b border-cream/10 py-5"
              style={{
                transitionDelay: open ? `${100 + i * 60}ms` : '0ms',
                transform: open ? 'translateY(0)' : 'translateY(20px)',
                opacity: open ? 1 : 0,
                transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease',
              }}
            >
              <span className="font-display text-3xl font-bold text-cream transition-colors duration-300 group-hover:text-sand-400">
                {link.label}
              </span>
              <span className="micro-label text-cream/40">
                0{i + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="px-6 pt-10">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="block w-full rounded-full bg-sand-400 py-4 text-center font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-charcoal-900"
          >
            Rent Your Gear
          </a>
          <p className="mt-8 font-sans text-[12px] leading-relaxed text-cream/40">
            Concept website — fictional brand created for demonstration purposes.
          </p>
        </div>
      </div>
    </>
  );
}
