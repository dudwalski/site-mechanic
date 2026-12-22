# G-L – Linguistic patterns (part of layer G)

Read with `G-copy.md` whenever the page has running text. G-copy asks whether copy is true, concrete and plain; this file finds formulaic writing that makes text sound mass-produced.

## GL1. Rules

1. **Never infer authorship.** People write like this too, and borrow it from chatbots; researchers say no tool settles origin. Describe the pattern and what it costs the reader. Never write "AI-generated text", percentages or detector results.
2. **Density, not single hits.** Report when at least 3 different patterns occur in one text block or page, or one pattern repeats 3+ times. One "crucial" is a word, not a finding. Exception: GL2.
3. **One systemic finding** with 2–4 quotes and their locations, usually P2; P1 when empty phrases replace information needed for a decision (price, scope, terms).
4. **Substance first.** The real fault under most patterns is missing facts. The fix is a fact, number, name or verb from the owner – not a synonym. Unknown → `[TO FILL IN]`.
5. **Judge by genre and brand voice.** Legal text, quotes, product names and documented voice (`brand.md`) are exempt.
6. Confidence: Medium for a dense cluster in English; for Polish **Medium at most, Low** if it rests on vocabulary alone (evidence below).

## GL2. Leftovers from a chat or template – Confirmed defects

Visible to users, single hit is enough. P1; P0 if they pose as real proof (G1).

- Assistant talk: "Certainly! Here is…", "I hope this helps", "As an AI language model", "as of my last update"; PL „Oto propozycja tekstu”, „Mam nadzieję, że to pomoże”, „Jako model językowy”.
- Unfilled slots: `[Your Company]`, `[Nazwa firmy]`, `2025-XX-XX`.
- Raw markup in rendered text: `**bold**`, `## heading`, `turn0search0`, `oaicite`, `contentReference`.
- Links with `utm_source=chatgpt.com` and similar: harmless to readers, P3 – check that the source exists and says what is claimed.

## GL3. Patterns

| ID | Pattern | EN | PL | Fix |
|---|---|---|---|---|
| GL-a | **Inflated importance** – ordinary thing as a milestone | stands as a testament to, pivotal, plays a vital role, ever-evolving landscape | „odgrywa kluczową rolę”, „stanowi fundament”, „w dynamicznie zmieniającym się świecie” | say what it does; drop the frame |
| GL-b | **Empty openers and signposts** | in today's fast-paced world, it's worth noting, whether you're… or… | „w dzisiejszych czasach”, „warto podkreślić/zauważyć”, „należy pamiętać”, „niezależnie od tego, czy…” | start with the second sentence |
| GL-c | **Tail analysis** – clause that adds a vague effect | …, ensuring quality, fostering growth, highlighting our commitment | „…, zapewniając najwyższy komfort”, „…, co przekłada się na…”, „…, podkreślając…” | cut, or give the measured effect |
| GL-d | **Negative parallelism** | not just X, but Y; it's not X, it's Y; no X, no Y, just Z | „nie tylko…, ale także…”, „to nie X – to Y”, „bez X, bez Y, po prostu Z” | state Y |
| GL-e | **Reflex triads** | fast, simple, and powerful | „szybko, wygodnie i bezpiecznie” | keep the one that is true and matters |
| GL-f | **Staccato** – runs of 1–3-word sentences | "Real teachers. Real breath. Real change." | „Szybko. Prosto. Skutecznie.” | one full sentence with a fact |
| GL-g | **Brochure vocabulary** | vibrant, seamless, nestled, boasts, elevate, delve, tapestry, showcase | „kompleksowy”, „innowacyjny”, „szeroki wachlarz”, „w sercu miasta”, „odkryj moc”, „idealne połączenie” | concrete noun and verb |
| GL-h | **Avoiding "is/has"** | serves as, features, offers, represents | „stanowi”, „pełni funkcję”, „charakteryzuje się” instead of „jest”, „ma” | is, has |
| GL-i | **Anonymous authority** | experts agree, studies show, industry-leading | „eksperci są zgodni”, „badania pokazują”, „wiodący na rynku” | name and link the source, or cut → G1 |
| GL-j | **Synonym carousel** – same thing renamed each sentence | product / solution / platform / tool | „firma / marka / podmiot”, „produkt / rozwiązanie / narzędzie” | one name throughout (also helps G3, F) |
| GL-k | **Balanced nothing** – "challenges" + upbeat ending, summary repeating the text | despite these challenges…; in conclusion | „mimo wyzwań…”, „podsumowując”, „przyszłość rysuje się…” | delete |
| GL-l | **Uniform shape** – equal paragraphs, every bullet "**Bold label:** sentence", bold sprinkled over key terms | | | format by content: prose, list or table |

**Polish-specific calques and typography** (spelling and usage faults on their own, P3; useful cluster evidence): Every Word Capitalised In Headings; English quotes ("…" for „…”, H2); unspaced em dash „słowo—słowo”; „adresować problem”, „dedykowany dla”, „w oparciu o” for „na podstawie”; „Twój/Państwo” mixed on one page; piled-up verbal nouns („dokonanie realizacji zamówienia” → „złożenie zamówienia”).

## GL4. Not evidence

Good grammar, formal register, a long word, curly quotes, a single dash, a list, bold as such, or text that "feels smooth". In Polish the spaced dash (– or —) is standard punctuation: never count it. Model habits change with every version, so a missing word list proves nothing either.

## GL5. Reporting and fixing

Example: "Offer page, 5 sections: importance without content (GL-a ×4, GL-c ×6, GL-e ×5), e.g. „…”. The reader learns no price, turnaround or area served. Give these three facts; cut the rest."

Rewrites are variants for approval (G4). Check your variant, and your own report, against GL3 – don't replace one formula with another. Keep voice, facts and the author's oddities: a specific, slightly uneven sentence beats a smooth empty one.

## Sources and strength

- English patterns: Wikipedia, "Signs of AI writing" (WikiProject AI Cleanup, CC BY-SA 4.0; revision 1347462356 via an archived copy, final part of the page not read) – editors' field observations on encyclopedia articles, descriptive, no error rates. Selection, web examples and wording are ours. **Moderate** for English prose, **Weak** for marketing pages, which used many of these phrases long before chatbots.
- Vocabulary shift after 2022 is measured in biomedical abstracts (Kobak et al., Science Advances 2025) – **Strong** for that corpus, not transferable to a single text.
- Triads and "both X and Y" across several models, English only; no reliable detector (K. Rudnicka, Science in Poland/PAP, 3.09.2026) – **Moderate**.
- Polish column: our equivalents, partly confirmed by a press list based on Rudnicka's comments (android.com.pl). No Polish corpus study found – **Weak**; hence the confidence cap.
