# Family Protection Kit PDFs (premium edition, Dec 2026)

`gen.py` writes HTML to /tmp/kit/letter and /tmp/kit/a4: every single page, the 18-page
booklet (`family-protection-kit-booklet`), the large-print edition
(`family-protection-kit-large-print`) and a cover for site images.
`pdf.mjs` renders them to `public/downloads/<name>-letter.pdf` / `-a4.pdf`, FAILS if any
page's content runs into its footer, and writes page PNGs to /tmp/kit/img.
It needs puppeteer-core + Chrome: copy it next to a puppeteer-core install (e.g. /tmp/pp) and run it there.

After a rebuild:
- zip: `cd public/downloads && for s in letter a4; do rm -f family-protection-kit-$s.zip; zip -qj family-protection-kit-$s.zip *-$s.pdf; done`
- site images in public/img/kit/ (420 px page thumbnails + kit-mockup.webp) are made from /tmp/kit/img with Pillow.
- keep the page list in src/pages/family-kit.astro in step with ORDER in gen.py.

Wording rule: kit text only repeats what the guides say (already sourced). Don't add new facts here.

## Quiz and talk kit (added 18 Dec 2026)
- `extras.py` (run automatically at the end of `gen.py`) builds the Spot the scam quiz (3 pages), the talk-kit facilitator guide (2 pages) in Letter and A4, and the 17 talk slides as one 16:9 PDF (`/tmp/kit/slides/` → `public/downloads/talk-kit-slides.pdf`).
- Quiz messages are copied from `src/data/examples.ts`; right answers are each guide's `rightMove`. If either changes, update `QUIZ` in `extras.py`.
- Zips now also include the slides: `zip -qj family-protection-kit-$s.zip *-$s.pdf talk-kit-slides.pdf`
- Site thumbnails: `public/img/kit/spot-the-scam-quiz.webp` (page 1) and `talk-kit-slides.webp` (slide 1, 640 px wide).
