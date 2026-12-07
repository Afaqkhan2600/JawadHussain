'use client';

import { useState } from 'react';
import { JAWAD_PHOTO } from '../lib/photo';

// The photo is embedded in lib/photo.ts, so it shows even if the image
// file never lands in public/images/ on the PC. The file copy in
// public/images/jawad-hussain.png is kept as a backup.
export function Portrait({ className = '', circle = false, framed = false }: { className?: string; circle?: boolean; framed?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  const frameClass = circle
    ? 'overflow-hidden rounded-full'
    : framed
      ? 'overflow-hidden border-[6px] border-white'
      : '';

  const imgClass = circle || framed
    ? 'h-full w-full object-cover object-top'
    : 'w-full border-2 border-ink object-cover';

  return (
    <div className={`relative ${frameClass} ${className}`}>
      <img
        src={JAWAD_PHOTO}
        alt="Jawad Hussain"
        width={360}
        height={440}
        onLoad={() => setLoaded(true)}
        onError={() => setMissing(true)}
        className={`${imgClass} ${loaded && !missing ? '' : 'hidden'}`}
      />
      {(!loaded || missing) && (
        <div
          className={
            circle
              ? 'flex aspect-square w-full flex-col items-center justify-center rounded-full bg-gradient-to-b from-navy to-wine px-4 text-center'
              : framed
                ? 'flex h-full w-full flex-col items-center justify-center bg-white/10 px-4 text-center'
                : 'flex min-h-64 w-full flex-col items-center justify-center border-2 border-dashed border-ink/40 bg-smoke px-6 py-10 text-center'
          }
          role="img"
          aria-label="Photo of Jawad Hussain — coming soon"
        >
          {circle || framed ? (
            <>
              {/* Suit silhouette — a tidy stand-in until the real photo is placed. */}
              <svg viewBox="0 0 64 64" className="h-16 w-16 text-white/70" fill="currentColor" aria-hidden="true">
                <circle cx="32" cy="20" r="11" />
                <path d="M10 58c2-13 11-20 22-20s20 7 22 20v2H10v-2z" />
              </svg>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-white/85">Photo coming soon</p>
            </>
          ) : (
            <>
              <p className="font-serif text-2xl font-bold text-ink/60">Jawad Hussain</p>
              <p className="mt-2 text-sm font-semibold text-ink/50">Photo coming soon</p>
              <p className="mt-1 text-xs text-ink/40">Place jawad-hussain.png in public/images</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
