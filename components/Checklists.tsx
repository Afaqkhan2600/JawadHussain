'use client';

import { useState } from 'react';
import { CHECKLISTS, type FirmKey } from '@/data/content';

export function Checklists({ firm }: { firm?: FirmKey }) {
  const list = firm ? CHECKLISTS.filter((c) => c.firm === firm) : CHECKLISTS;
  const [activeId, setActiveId] = useState(list[0].id);
  const active = list.find((c) => c.id === activeId) ?? list[0];

  return (
    <section id="checklists" className="bg-smoke">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Document checklists</p>
        <h2 className="mt-2 max-w-2xl text-3xl sm:text-5xl">Bring the right documents. Save a second visit.</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">
          These are the documents most applications need. Every case is different — Jawad will confirm
          your exact list at your consultation.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Document checklists">
          {list.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={activeId === c.id}
              onClick={() => setActiveId(c.id)}
              className={`border-2 border-ink px-4 py-2 text-sm font-black ${
                activeId === c.id ? 'bg-navy text-white' : 'bg-white hover:bg-white/70'
              }`}
            >
              {c.title}
              <span className="ml-2 text-xs font-bold opacity-70">{c.firm === 'law' ? '17B' : '17A'}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 border-2 border-ink bg-white p-6 sm:p-8">
          <h3 className="text-2xl font-black">{active.title}</h3>
          <p className="mt-2 max-w-3xl leading-relaxed text-ink/70">{active.intro}</p>
          <ul className="mt-6 space-y-3">
            {active.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-gold text-xs font-black" aria-hidden="true">
                  ✓
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
