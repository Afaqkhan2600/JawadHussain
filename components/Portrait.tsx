import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Jawad's photo slot. Afaq places Jawad's real photo at
 * public/images/jawad-hussain.png — until then the slot stays blank
 * (no AI portrait, no fake photo). The check runs at build time, so
 * adding the file and rebuilding shows the photo automatically.
 */
export function Portrait({ className = '' }: { className?: string }) {
  const photoExists = existsSync(join(process.cwd(), 'public', 'images', 'jawad-hussain.png'));

  if (photoExists) {
    return (
      <img
        src="/images/jawad-hussain.png"
        alt="Jawad Hussain"
        width={360}
        height={440}
        className={`border-2 border-ink object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex min-h-64 flex-col items-center justify-center border-2 border-dashed border-ink/40 bg-smoke px-6 py-10 text-center ${className}`}
      role="img"
      aria-label="Photo of Jawad Hussain — coming soon"
    >
      <p className="font-serif text-2xl font-bold text-ink/60">Jawad Hussain</p>
      <p className="mt-2 text-sm font-semibold text-ink/50">Photo coming soon</p>
    </div>
  );
}
