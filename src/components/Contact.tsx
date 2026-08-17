import { useState } from 'react';
import { Send } from 'lucide-react';

const ADVENTURE_TYPES = [
  'Weekend Camping',
  'Mountain Expedition',
  'Water Adventure',
  'Multi-Day Hike',
  'Not sure yet',
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-forest-800 py-24 text-cream sm:py-32">
      <div className="container-wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <div className="reveal mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-sand-400" />
              <span className="micro-label text-sand-300">09 — Contact</span>
            </div>
            <h2 className="reveal display-xl text-cream text-[clamp(2.5rem,5.5vw,4.5rem)]" style={{ ['--reveal-delay' as string]: '80ms' }}>
              Let&apos;s plan
              <br />
              your trip.
            </h2>
            <p className="reveal mt-6 max-w-sm font-sans text-base leading-relaxed text-cream/70" style={{ ['--reveal-delay' as string]: '160ms' }}>
              Tell us where you want to go and what you need. We will reply with a
              curated gear list and next steps.
            </p>

            <div className="reveal mt-10 space-y-4 font-sans text-sm text-cream/60" style={{ ['--reveal-delay' as string]: '220ms' }}>
              <p>
                <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">Studio</span>
                12 Alpine Way, Fictional District
              </p>
              <p>
                <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">Email</span>
                hello@AYO-fictional.demo
              </p>
              <p>
                <span className="block font-sans text-[11px] uppercase tracking-[0.2em] text-sand-300">Hours</span>
                Mon–Sat · 09:00–18:00
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-lg border border-cream/15 bg-forest-900/40 p-10 text-center animate-fade-in">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sand-400 text-charcoal-900">
                  <Send size={22} />
                </div>
                <h3 className="font-display text-2xl font-bold text-cream">Inquiry sent</h3>
                <p className="mt-3 max-w-sm font-sans text-sm text-cream/70">
                  Thanks for reaching out. This is a demo form, so no message was
                  actually delivered — but in a real build it would be on its way.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-sand-300 transition-colors hover:text-cream"
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form
                action="https://formsubmit.co/ayoub123123321321@gmail.com"
                method="POST"
                onSubmit={() => setSent(true)}
                className="reveal space-y-6"
                style={{ ['--reveal-delay' as string]: '120ms' }}
              >
                {/* Formsubmit hidden fields */}
                <input type="hidden" name="_subject" value="New AYO Adventure Inquiry" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Name" name="name" type="text" placeholder="Your full name" required />
                  <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
                  <Field label="Phone" name="phone" type="tel" placeholder="Optional" />
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream/60">
                      Adventure Type
                    </label>
                    <select
                      name="adventure_type"
                      className="rounded-lg border border-cream/20 bg-forest-900/40 px-4 py-3.5 font-sans text-sm text-cream outline-none transition-colors focus:border-sand-400"
                      defaultValue=""
                    >
                      <option value="" disabled className="bg-forest-900">
                        Select an adventure
                      </option>
                      {ADVENTURE_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-forest-900">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <Field label="Preferred Dates" name="dates" type="text" placeholder="e.g. 14–17 September" />

                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream/60">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about your trip..."
                    className="resize-none rounded-lg border border-cream/20 bg-forest-900/40 px-4 py-3.5 font-sans text-sm text-cream placeholder:text-cream/30 outline-none transition-colors focus:border-sand-400"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-sand-400 px-8 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-charcoal-900 transition-all duration-300 hover:bg-cream sm:w-auto"
                >
                  Send Inquiry
                  <Send size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p className="font-sans text-[11px] text-cream/40">
                  Demo form — submissions are handled via Formsubmit.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream/60">
        {label}
        {required && <span className="text-sand-400"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="rounded-lg border border-cream/20 bg-forest-900/40 px-4 py-3.5 font-sans text-sm text-cream placeholder:text-cream/30 outline-none transition-colors focus:border-sand-400"
      />
    </div>
  );
}
