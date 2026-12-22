# Design craft (part of layer A)

A page can be free of slop and still badly designed. This file holds what a designer checks after the ornaments are gone. Read it in a full Audit (after `A-visual.md`) and in Improve before the plan; skip it in Quick.

**How to use it.** Numbers here are practitioners' working ranges, not standards: a value outside a range is a lead. Report it only with a measurement and a concrete harm (what is hard to find, read, compare or operate), usually P2 – P1 when it blocks the main task. Group misses with one cause. Findings go to the layer named in brackets and count towards its limits. The brand file wins over every range below; WCAG wins over both.

## D1. Direction in five lines

Write it for yourself in step 2 of the audit, from the material only; in Improve → Direction show it to the owner.

- **Product** – what it does and for whom, one plain sentence.
- **Character** – 2–3 concrete words. "Clean, modern, minimal, premium" don't count: they describe every template.
- **World** – the place, material or tool the product belongs to. Source for tint, accent and imagery.
- **Moments** – the 1–2 places that deserve richness (product view, key chart, real photo). Everything else stays quiet.
- **Signature** – one small detail only this product would have, used consistently.

**Swap test:** put a competitor's name on the first screen. If headline, picture and section order still fit, that is the interchangeability finding – quote what fits anyone. Slop spreads richness over chrome (buttons, borders, backgrounds); craft puts it into one or two moments of content.

## D2. First screen [A, H1]

- At 1280×800 and 390×844: headline, one supporting sentence, main action and the start of the main visual are visible without scrolling.
- One primary action, at most one secondary. Two filled buttons side by side = competing actions.
- The visual shows the product, place, people or result. An empty gradient box, a drawn stand-in or grey placeholder bars show nothing (IM9).
- No dead band: a large empty strip under a short hero is unfinished composition. Fix with a larger visual or heading, never with more copy.

## D3. Hierarchy and composition [A]

| Check | How | Miss |
|---|---|---|
| Squint test | blur the screenshot ~10 px: can you still point to 1st, 2nd, 3rd? | everything equally loud, or decoration first |
| Greyscale test | does hierarchy survive without colour? | colour does the work of size, weight and space |
| One or two levers | levels differ by size, weight **or** colour; all three only for the single most important element | shouting |
| Labels below data | label quieter than its value (forms, stats, tables) | labels compete with data |
| Proximity | space inside a group < space between groups; space above a heading ≥ ~2× the space below | heading floats between sections |
| Spacing scale | few repeated steps (often 4/8-based) instead of 13, 17, 23 px one-offs | visual noise |
| Alignment | icons, labels, numbers share edges; long text aligned to the start | ragged columns, centred paragraphs |
| Containment ladder | space → hairline → tinted area → card. Card only for a discrete, movable or clickable item; rows of dense data are a list or table | everything in a card (L3, L4) |
| Rhythm | sections differ in density and weight according to content | same block repeated (L13) |

## D4. Type and colour [A, H, B]

- **Type:** 1–2 families (mono as a third only for code or figures), ≤3 weights in use, clear steps between levels; body ≥16 px, line-height 1.4–1.7, 45–75 characters per line; headings 1.0–1.25. Uppercase headings that wrap need ≥1.0. Two near-identical families = no reason for the second. Test with real text in the site's language, incl. diacritics.
- **A new font is not a fix by itself.** Swapping Inter for another fashionable default (Instrument Serif, Fraunces, Space Grotesk) trades one template for another.
- **Colour:** one neutral ramp, three text roles (primary, secondary, muted), one accent for action, selection or the key figure. Accent on everything = no accent. State colours only mean state, never the only carrier (B 1.4.1).
- **Dark theme** is derived, not inverted: elevation by lighter surfaces, not shadows; accents retuned; every pair re-measured.
- **Depth means layering:** no shadow in flow, small for raised, large only for what floats above the page. One level per surface.

## D5. Components and feedback [H1, B, K]

- **States exist and differ:** default, hover, focus, active, disabled, loading, error, success. Hover is one signal; nothing non-interactive reacts to the pointer.
- **Can you tell what is clickable?** Links and buttons look interactive at rest; decoration doesn't look like a control.
- **Feedback time:** press response ≤0.1 s; >1 s show activity; >10 s show progress and let the user leave. Label states ("Saving…" → "Saved"). Use the least feedback that still tells the result.
- **Undo beats "Are you sure?"** for reversible actions; confirm only the irreversible, naming what will be lost.
- **Forms:** visible label, field width hints at the expected input, optional marked, error next to the field with the fix, input kept after an error.
- **Empty state:** what belongs here, why, one action.
- **Orientation:** landing on any inner page, can you tell the site, page, section and way back?

## D6. Data and dashboards [A, H]

| Data | Form |
|---|---|
| one value | figure + label + comparison ("+12% vs last month") |
| 2–7 categories | bars from zero |
| change over time | line |
| share of a whole | one stacked bar or a list with bars; not a wall of donuts and gauges |
| many categories or lookup | table: numbers right-aligned, tabular figures, one format |

One chart leads, the rest support. One accent series, others neutral; more hues only if series must be told apart, plus labels. Dual axes and truncated bars mislead → P1 if they change the conclusion. Sparklines on every tile = decoration (L16).

## D7. Motion [A, C]

Each animation answers "what does this explain?": where something came from, what changed, that it worked. Otherwise cut. Fast and frequent actions (row hover, typing) get no perceptible delay; motion never blocks the next click. Animate `transform`/`opacity`, not size or position; no `transition: all`. One curve, 2–3 durations (~120–200 ms feedback, ~200–400 ms panels). Exit no longer than entrance. No scroll hijacking, no replaced cursor.

## D8. Section order follows the visitor's job [A, F]

Hero → three cards → stats → testimonials → CTA → newsletter is a software template. Compare the page with what its visitor came to do:

| Job | Must be easy to reach | Natural ending |
|---|---|---|
| book (clinic, restaurant, class) | free times or phone, prices, address, hours | booking + practical details |
| buy | product, price, options, delivery, returns | the offer again |
| visit | today's hours, address, what's on | how to get there |
| hire (studio, contractor) | work done, scope, area served, contact | contact |
| sign up (software) | product at work, price, integrations | trial with its terms |
| attend | date, place, programme, tickets | tickets, questions |
| read / subscribe | latest issue, archive, author | sign-up (here it is native) |

A missing "must" item that the visitor needs to act = H1/H4 finding. If the fact isn't in the material, ask for it – never fill it in.

## D9. Custom illustration and interactive figures (Direction only)

One figure = one idea, readable at 240 px without a label. The resting frame is composed, not empty. Hit areas stay put when the drawing moves. One highlight that means one thing. No text baked into images. Loops stop off-screen and under reduced motion. A real photo or the real product usually beats a drawing.

## Sources

Our own wording and selection; ranges differ between sources and are practice, not proof. Based on: wondelai/skills (MIT: refactoring-ui, web-typography, ux-heuristics, design-everyday-things, microinteractions, top-design, steve-jobs-design-review, hillclimb), Nutlope/hallmark (MIT), meta/astryx (MIT), lucasmarkes/hairline (MIT), 21st-dev/magic-mcp (ISC). D1 and parts of D4 and D6 are adapted from **unslop** by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, CC BY 4.0, shortened and changed. Commits: `sources.md`.
