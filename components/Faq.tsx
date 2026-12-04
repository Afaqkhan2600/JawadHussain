'use client';

import { useState } from 'react';
import { FAQS } from '@/data/content';

export function Faq({ faqs = FAQS }: { faqs?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Questions, answered</p>
      <h2 className="mt-2 max-w-2xl text-3xl sm:text-5xl">Frequently asked questions</h2>
      <div className="mt-8 divide-y-2 divide-ink border-y-2 border-ink">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-lg font-black leading-snug sm:text-xl">{f.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink text-lg font-black" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && <p className="max-w-3xl pb-6 leading-relaxed text-ink/75">{f.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
