import { Instagram, Youtube, Facebook } from 'lucide-react';
import { NAV_LINKS } from '@/data/content';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-cream">
      <div className="container-wide py-16 sm:py-20">
        {/* Top */}
        <div className="flex flex-col gap-12 border-b border-cream/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
              AYO
            </span>
            <p className="mt-3 font-sans text-sm uppercase tracking-[0.2em] text-cream/50">
              Go further. Carry less.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex w-fit items-center gap-3 rounded-full border border-cream/30 px-7 py-3.5 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-cream transition-all duration-300 hover:border-sand-400 hover:bg-sand-400 hover:text-charcoal-900"
          >
            Rent Your Gear →
          </a>
        </div>

        {/* Middle */}
        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-3 lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">
              Navigation
            </span>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-cream/70 transition-colors duration-300 hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">
              Visit
            </span>
            <p className="mt-5 font-sans text-sm leading-relaxed text-cream/60">
              12 Alpine Way
              <br />
              Fictional District
              <br />
              Open Mon–Sat
            </p>
          </div>

          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">
              Contact
            </span>
            <p className="mt-5 font-sans text-sm leading-relaxed text-cream/60">
              hello@ayo-fictional.demo
              <br />
              +00 000 000 000
            </p>
          </div>

          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">
              Follow
            </span>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-all duration-300 hover:border-sand-400 hover:bg-sand-400 hover:text-charcoal-900"
                >
                  <s.icon size={17} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-cream/40">
            © {new Date().getFullYear()} AYO — Fictional concept brand
          </p>
          <p className="font-sans text-[11px] text-cream/40">
            Concept website — fictional brand created for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
