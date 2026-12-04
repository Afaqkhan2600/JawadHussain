'use client';

import { useMemo, useState } from 'react';
import { CONTACT, LANGUAGES, FIRMS } from '@/lib/site';

/**
 * Booking form. No fake submit: it composes a real WhatsApp message
 * (to the firm's own number) and a real email, from what the visitor typed.
 */
export function BookingForm() {
  const [name, setName] = useState('');
  const [firm, setFirm] = useState<'accountancy' | 'law' | 'both'>('law');
  const [language, setLanguage] = useState('English');
  const [day, setDay] = useState('Monday');
  const [time, setTime] = useState('Morning');
  const [message, setMessage] = useState('');

  const firmLabel =
    firm === 'accountancy'
      ? `${FIRMS.accountancy.name} (Suite 17A)`
      : firm === 'law'
        ? `${FIRMS.law.name} (Suite 17B)`
        : 'Both firms (Suites 17A and 17B)';

  const text = useMemo(() => {
    const lines = [
      'Hello, I would like to book a consultation with Jawad Hussain.',
      `Name: ${name || '(your name)'}`,
      `Firm: ${firmLabel}`,
      `Preferred language: ${language}`,
      `Preferred day: ${day}`,
      `Preferred time: ${time}`,
    ];
    if (message.trim()) lines.push(`Message: ${message.trim()}`);
    return lines.join('\n');
  }, [name, firmLabel, language, day, time, message]);

  const whatsappUrl = `https://wa.me/447345567095?text=${encodeURIComponent(text)}`;
  const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Consultation request — ${name || 'new enquiry'}`,
  )}&body=${encodeURIComponent(text)}`;

  const input =
    'w-full border-2 border-ink bg-white px-3 py-2.5 text-sm font-semibold outline-none focus:border-wine';
  const label = 'mb-1 block text-xs font-black uppercase tracking-[0.15em]';

  return (
    <section id="contact-form" className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Contact us</p>
            <h2 className="mt-2 text-3xl sm:text-5xl">Tell us what you need. We will call you back.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/80">
              Fill in the form and send it by WhatsApp or email — it goes straight to the office with
              everything already written out. Or call {CONTACT.phoneDisplay} directly, {CONTACT.hours}.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-white/85">
              <li><strong className="text-gold">1.</strong> We confirm your appointment and the fixed fee in writing.</li>
              <li><strong className="text-gold">2.</strong> You bring your documents (see the checklists above).</li>
              <li><strong className="text-gold">3.</strong> Jawad explains your options honestly — including when an application is not the right step.</li>
            </ul>
          </div>

          <form
            className="border-2 border-white/25 bg-white p-6 text-ink sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className={label}>Your name</label>
                <input id="bk-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={input} />
              </div>
              <div>
                <label htmlFor="bk-firm" className={label}>Which firm?</label>
                <select id="bk-firm" value={firm} onChange={(e) => setFirm(e.target.value as typeof firm)} className={input}>
                  <option value="law">{FIRMS.law.name} (17B)</option>
                  <option value="accountancy">{FIRMS.accountancy.name} (17A)</option>
                  <option value="both">Both firms</option>
                </select>
              </div>
              <div>
                <label htmlFor="bk-lang" className={label}>Preferred language</label>
                <select id="bk-lang" value={language} onChange={(e) => setLanguage(e.target.value)} className={input}>
                  {LANGUAGES.map((l) => (
                    <option key={l.name} value={l.name}>{l.name} ({l.native})</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bk-day" className={label}>Preferred day</label>
                <select id="bk-day" value={day} onChange={(e) => setDay(e.target.value)} className={input}>
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bk-time" className={label}>Preferred time</label>
                <select id="bk-time" value={time} onChange={(e) => setTime(e.target.value)} className={input}>
                  {['Morning', 'Afternoon', 'Any time'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bk-msg" className={label}>What do you need help with? (optional)</label>
                <textarea id="bk-msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="e.g. Spouse visa — my partner is in the UK" className={input} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-wine px-5 py-3 text-sm font-black uppercase tracking-wide text-white hover:bg-wine-deep"
              >
                Send via WhatsApp
              </a>
              <a
                href={mailtoUrl}
                className="border-2 border-ink px-5 py-3 text-sm font-black uppercase tracking-wide hover:bg-smoke"
              >
                Send via email
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink/60">
              Your message is composed on your device and sent by you — nothing is stored on this website.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
