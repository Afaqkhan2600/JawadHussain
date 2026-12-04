# Jawad Hussain — jawadhussain.co.uk

A simple, clean five-page personal website for **Jawad Hussain AFA MIPA** —
IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum
and Protection, registration `003Nz00000SE4RpIAL`) and financial accountant
in Barking, London.

Two practices, one office:
- **Suite 17A — Adam Financial Accountants Ltd** (Company No. 15493165) —
  [adamfinancialaccountants.co.uk](https://adamfinancialaccountants.co.uk),
  email info@adamfinancialaccountants.co.uk
- **Suite 17B — Adam Law Chambers Ltd** (Company No. 17001924) —
  [adamlawchambers.co.uk](https://adamlawchambers.co.uk) — site not ready yet,
  linked and marked “coming soon”, email info@adamlawchambers.co.uk

Office: 17 Roding House, 2 Cambridge Road, Barking, London IG11 8NL.
Phone 020 3930 0063 (same for both firms) · WhatsApp +44 7345 567095 ·
Mon–Fri 12:00 PM – 10:00 PM.

**Jawad is an immigration adviser, NOT a solicitor.** Never call him a solicitor
on this site.

The logo is only his name — “Jawad Hussain” as a serif wordmark with a thin
gold rule and “Immigration · Accountancy” underneath. There is no JH monogram
anywhere on the site.

## Open it in VS Code

1. Install [Node.js LTS](https://nodejs.org/) (version 18.18 or newer) and
   [VS Code](https://code.visualstudio.com/).
2. Copy this folder to your PC, e.g. `C:\Users\alamg\jawadhussain`.
   Do **not** copy `node_modules` or `.next` — they are large and are rebuilt
   on your PC.
3. In VS Code: **File → Open Folder** → choose that folder.
4. Open the built-in terminal (**Terminal → New Terminal**) and run:
   ```
   npm install
   npm run dev
   ```
5. Open the link it prints, usually `http://localhost:3000`.

To build for hosting (e.g. Hostinger / Vercel):
```
npm run build
npm run start
```

## Pages (5 only — a simple site, not a bulky one)

- `/` — Home: header with Jawad’s photo slot, “His details at a glance”
  (all his details, directly below the header), the two firm cards, and a
  small languages + contact area at the bottom.
- `/about` — About Jawad: his story, qualifications, both companies with
  company numbers, languages, and a clear note that he is an adviser,
  not a solicitor.
- `/immigration` — Immigration services, what IAA Level 1 means, document
  checklists, and FAQs.
- `/accountancy` — Accountancy services, who it helps, key tax dates, and
  document checklists.
- `/contact` — Office, phone, both emails, WhatsApp, and a booking form
  that composes a real WhatsApp message or email to the office.

Layout matches the AirFryersBuy project: no `src/` folder — `app/`,
`components/`, `lib/`, `data/`, `public/` at the project root, `next.config.ts`,
TypeScript, Tailwind v4, Next 15, React 19.

## Add Jawad’s real photo

The photo slot on the Home and About pages is **left blank on purpose**.
There is no AI portrait on this site.

1. Save Jawad’s real photo as `jawad-hussain.png`.
2. Put it in `public/images/` (so the file is
   `public/images/jawad-hussain.png`).
3. Restart `npm run dev` (or rebuild with `npm run build`) — the photo
   will show automatically in the slot. Nothing else needs changing.

## Still needed from Afaq / Jawad

- Jawad’s real photo (see above — file name `jawad-hussain.png`).
- Jawad’s own details and wording for the “His details at a glance” panel
  on the Home page — some of that content is his to provide; what is
  there now is written from the verified facts.
- Confirmation of the fees wording — no prices are stated on the site;
  fees are confirmed in writing after a first consultation.
