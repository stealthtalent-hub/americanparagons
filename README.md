# American Paragons — Design System

> Olympian, not theatrical. Laurel, star, deep navy, and the three metals.

**American Paragons** is a brand built around a single classical mark: a **gold laurel
wreath** opening around a **five-pointed star**, with the wordmark **AMERICAN PARAGONS**
set in cream Roman capitals on a near-black navy field. The identity borrows the visual
grammar of the Olympic movement and of American civic design — the wreath of victory, the
star, the medal ramp of gold / silver / bronze — and keeps it restrained: flat color,
sharp type, generous space, no ornament that isn't earning its keep.

## What we were given

| Source | What it is | In this system as |
|---|---|---|
| `uploads/American Paragons_blue background.png` | Primary lockup: cream + gold wordmark on the brand navy field (1280×853) | `assets/logo-lockup-navy.png` |
| `uploads/American Paragons_ no background.png` | Same lockup, transparent background, cream wordmark | `assets/logo-lockup-light.png` |
| `uploads/American Paragons_no background blue outline.png` | Transparent lockup with a navy keyline around the letterforms — for light backgrounds | `assets/logo-lockup-outline.png` |
| `uploads/Circular_icon.png` | Circular app/avatar mark: laurel wreath alone on navy (1080×1080) | `assets/mark-laurel-circle.png` |

**That is the entire supplied source.** There was no codebase, no Figma file, no website,
and no written brand brief. Everything below is derived from the four marks: colors are
pixel-sampled from the artwork, and the type, spacing, component, and tone systems are
authored to fit them. Anything that reads like a fact about the organization's business is
**not** stated here — the sample copy in the UI kit is clearly-labeled placeholder.
Send real copy, real photography, and a one-paragraph description of what American Paragons
does, and the kit becomes accurate rather than plausible.

## Font flag ⚠️

No brand font files were supplied. The wordmark is a high-contrast transitional serif in
all caps; the nearest freely licensed matches are bundled from Google Fonts:

- **Display → Cinzel.** Roman inscriptional capitals. Closest available stand-in for the
  wordmark's letterforms and the right register for headlines.
- **Sans → Jost.** A Futura-lineage geometric — the typographic idiom of Olympic poster
  design (Munich '72 onward). Carries body copy, UI, and eyebrows so the system reads
  modern and professional rather than costumed.
- **Mono → IBM Plex Mono.** Numerals, times, standings, tabular data.

Every component reads `--font-display` / `--font-sans` / `--font-mono`. Send the real
files and the swap propagates automatically. Note also that fonts load from the Google
Fonts CDN (`tokens/fonts.css`) rather than being self-hosted — supply files and we
self-host.

---

## Content fundamentals

The voice is **the record book**: precise, declarative, unhurried. It states what happened
and what standard was met. It never hypes; the achievement does that.

- **Person.** The organization speaks as **we**, sparingly. The reader is **you** in
  calls to action, but most copy is written about the *work* rather than about either
  party. Third-person is the default for anything describing a person or a result.
- **Casing.** Headlines in **title case or sentence case, never all-caps** — the wordmark
  owns all-caps display. Eyebrows and labels are **ALL-CAPS with 0.24em tracking**
  (`THE STANDARD`, `CLASS OF 2026`, `SELECTION CRITERIA`). Buttons are sentence case.
- **Numerals.** Ordinals and counts are set in mono and stated plainly: `01`, `XXIV`,
  `2026`. Roman numerals are allowed for editions and years only — one per view, at most.
  Never spell out a number a reader would scan.
- **Sentence shape.** Short declaratives. One idea per sentence. No stacked subordinate
  clauses, no rhetorical questions, no "it's not X — it's Y."
- **Vocabulary.** *standard, merit, class, selection, distinction, record, honor,
  nomination, criteria, laureate, citation.* Avoid: *journey, unlock, elevate, empower,
  world-class, best-in-class, game-changing.*
- **Tone examples**
  - Headline: **"Excellence, on the record."**
  - Sub: "A standing account of American achievement — nominated, reviewed, and published."
  - Eyebrow: `THE STANDARD` · `SELECTION` · `CLASS OF 2026`
  - Primary CTA: **"Submit a nomination"** · Secondary: "Read the criteria"
  - Empty state: "No entries yet."
  - Error: "That nomination is missing a citation."
- **Emoji.** None. Not in product, not in marketing.
- **Typographic marks.** The **★** from the mark and the **·** separator are the only
  decorative glyphs. Em dashes sparingly; en dashes for ranges (`2018–2026`).
- **Vibe.** Civic and permanent. It should read like the plaque, not the press release.

---

## Visual foundations

### Color
Four families, all sampled from the artwork. **Navy `#04021A`** is the brand's dark
field — nearly black with a violet cast; it is the anchor, not a background gradient.
**Cream `#F1E7CF`** is the type color on navy and the warm cast that keeps the light
surfaces (`--paper #FCFAF4`) off pure white. **Gold `#DCB034`** is the single accent —
laurel, rules, primary action, focus. Silver and bronze exist as a **medal ramp**
(`--tier-gold / --tier-silver / --tier-bronze`) for ranking, tiers, and category coding;
they are structural, not decorative, and they never appear as a page background.

Two surface worlds: **paper** (cream-white, navy text) and **field** (navy, cream text).
Layouts alternate between them section to section. Gold covers roughly **5% of any view** —
a rule, a mark, one button. If a screen looks gold, it is wrong.

### Metal treatment
Metals may be flat (`--gold-500`) or **leafed** — a shallow directional gradient
(`--gild`, `--silverleaf`, `--bronzeleaf`) applied to a medal, a rule, or display type
via `background-clip: text`. Leaf is reserved for the mark, medals, and one hero rule per
page. Never leaf body copy, never leaf a button, never add bevels, embosses, or drop-shadow
"engraving."

### Type
`Cinzel` for display and headings — 400–700, letterspaced `0.02em` because Roman capitals
need air, `text-wrap: balance` always. `Jost` at 300 for ledes (the light weight is what
makes it feel poised), 400 for body, 500–600 for UI. `IBM Plex Mono` for anything
tabular. Scale is a 1.25 major third from a 16px base. Body measure caps at 680px.

### Backgrounds
Flat fields first. Permitted layers: a **hairline rule system** (1px, `--line-hairline`);
the **circular laurel mark** at very low opacity as a large watermark on navy; and
**full-bleed photography under a scrim** (`--scrim`). No mesh gradients, no blobs, no
pattern tiles, no glassmorphism. Photography, when used, is warm-neutral, high-contrast,
and mostly desaturated — a hint of gold in the highlights, no heavy filters, fine grain
acceptable at ≤4%.

### Borders & radii
Architectural. `--r-sm 2px` and `--r-md 4px` cover most surfaces, `--r-lg 8px` on large
cards, `--r-pill` only on tags and status chips, `--r-circle` only on the laurel mark and
avatars. Hairline `1px` borders are the default; `2px` marks emphasis; the **gilded rule**
(`--bw-rule 3px` in gold, 48px wide) is the signature section divider that opens most
headings.

### Cards
Three kinds. **Paper** — white surface, hairline border, `--shadow-sm`, 4px radius; the
workhorse. **Field** — navy surface, `--line-on-dark` border, cream text; used for
featured or inverted sections. **Laureled** — paper card with a 3px gold top rule and
`--shadow-md`; reserved for honored/ranked content. Cards do not tilt, glow, or scale on
hover; they raise one shadow step and their top rule brightens.

### Shadows
Cool navy, low and wide — `--shadow-xs` through `--shadow-lg`. Nothing floats far off the
page. `--shadow-inset-top` gives raised cream surfaces a paper edge. `--glow-gold` exists
only for focus and the active medal state.

### Motion
Measured. `--dur 200ms` with `--ease` (a decelerating curve). Fades and 4–8px
translations. **No bounce, no overshoot, no spring.** The one signature motion is a
**slow gold sweep** across a rule or the wreath on entry (`--dur-slow`, once, never
looping). `prefers-reduced-motion` is respected everywhere.

### Hover & press
Hover **changes color**, it does not fade opacity: gold fills darken to `--gold-600`,
navy fills lighten to `--navy-700`, ghost buttons take a `--gold-500` border. Press
darkens one more step and translates 1px down — no scale transforms. Links go gold with
a gold underline. Focus is always `--focus-ring` (3px gold at 45%), never removed.

### Transparency & blur
Used only for **scrims over photography** and the sticky nav's backdrop blur when it
overlaps content. No frosted panels, no translucent cards.

### Layout
1200px container, 680px prose, 32px gutters, sticky 76px nav. Strong left-aligned
editorial grid; **centered layouts only for the hero and for award/citation moments**,
where symmetry is the point (the mark itself is symmetrical). Section headings are
preceded by a gilded rule and an all-caps eyebrow.

---

## Iconography

- **Primary marks.** `assets/mark-laurel-circle.png` (circular wreath, navy field — app
  icon, avatar, favicon, watermark) and the three wordmark lockups. Reach for these before
  any icon. Use `logo-lockup-navy.png` on dark, `logo-lockup-outline.png` on light or
  photographic backgrounds, and `logo-lockup-light.png` where the cream wordmark sits on a
  dark field you're supplying yourself. Minimum lockup width 180px; clear space equal to
  the star's height on all sides. Never recolor, stretch, rotate, or add effects to the mark.
- **Icon set — SUBSTITUTION, flagged.** The brand ships no icon set. Use
  **[Lucide](https://lucide.dev)** from CDN as the working set: its even, geometric line
  style sits comfortably beside Jost and doesn't compete with the wreath's solid forms.
  Load `<script src="https://unpkg.com/lucide@latest"></script>` then `lucide.createIcons()`.
  **Stroke width 1.5**, `currentColor`, 20px default. Swap the moment a real set exists.
- **Themed picks:** `award`, `medal`, `star`, `trophy`, `scroll-text`, `gavel`,
  `landmark`, `badge-check`, `bookmark`, `calendar`, `arrow-right`.
- **Emoji: never.** The only glyph-as-icon usage is the **★** from the mark and `№` for
  edition numbering.
- **Do not** hand-draw laurel, wreath, star, or medal SVGs in the brand style. Use the
  supplied artwork or request new art.

---

## Index

| Path | What |
|---|---|
| `styles.css` | **Entry point.** Link this; it `@import`s every token file. |
| `tokens/colors.css` | Brand ramps, surfaces, text, lines, medal tiers, status, effects |
| `tokens/typography.css` | Families, weights, scale, tracking + `.ap-*` type classes |
| `tokens/spacing.css` | Spacing, radii, borders, shadows, motion, layout |
| `tokens/fonts.css` | Webfont imports (substitutes — see Font flag) |
| `tokens/base.css` | Element defaults: body, links, selection, focus |
| `assets/` | Four supplied brand marks |
| `guidelines/` | Foundation specimen cards (Design System tab) |
| `components/core/` | Button, IconButton, Badge, Tag, Card, Stat, Rule, Medal |
| `components/forms/` | Input, Select, Checkbox, Switch |
| `components/navigation/` | Tabs |
| `components/feedback/` | Dialog, Toast |
| `slides/` | Six presentation templates (title, section, three-up, stats, roster, statement) |
| `ui_kits/website/` | Marketing-site kit (placeholder copy — see above) |
| `SKILL.md` | Agent-Skills entry point |

### Intentional additions
No source defined a component inventory, so the set is a standard primitive library sized
to the brand. Two are brand-specific rather than generic:
- **Medal** — gold/silver/bronze tier disc. The medal ramp is core to the identity, and
  ranking is the one visual job a generic Badge can't do honestly.
- **Rule** — the gilded section divider. It appears above nearly every heading; making it a
  component keeps the 3px × 48px gold spec from drifting.
