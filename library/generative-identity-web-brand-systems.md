---
lib-id: LIB-007
title: Generative Identity on the Web — Rule-Based Brand Systems, Fixed Cores, and the CSS Primitives That Now Carry Them
subjects: design-system testing
type: research-note
created: 2026-12-08
updated: 2026-12-10
abstract: Five-angle temporal validity matrix investigation into generative (dynamic, flexible) brand identities, from Gerstner's Designing Programmes to browser-native implementation. The durable pattern across 60 years and every medium is a fixed recognisable core plus deterministic, parameterised variation; identities without a fixed core or relying on unchecked randomness struggled (MIT Media Lab 2011 was retired after failing to distinguish its research groups, a failure read here as a missing fixed core). As of 2026 most of the needed CSS (container queries, trig and stepped math, @property, container style queries, scroll-driven animation) is Baseline in all engines, while random(), if(), @function and sibling-index() remain engine-specific enhancements.
---

# Generative Identity on the Web — Rule-Based Brand Systems, Fixed Cores, and the CSS Primitives That Now Carry Them

*Researched December 8, 2026*

---

## Summary

A generative identity works when it defines a fixed, recognisable core and generates everything else from rules applied to inputs such as content, available space or a stable seed. It fails when the memorable part itself varies, or when "generative" is read as "random on every visit". The MIT Media Lab's 40,000-variant logo was retired after three years, reportedly because it failed to distinguish the lab's 23 groups. Its successor kept the grid and fixed one monogram, which this note reads as support for a fixed core. On the web, the cross-browser CSS for this arrived in three waves:
- 2023–24: math and space awareness (trig functions, `round()`/`mod()`, container units, `@property`)
- 2026: state awareness (container style queries in May, scroll-driven animations in October, typed arithmetic)
- Still engine-specific: randomness, counting and conditionals (`random()`, `sibling-index()`, `if()`, `@function`), so they must sit on a deterministic Baseline fallback.

For a token system like Onyx, the consequence is concrete. The brand invariant becomes a tested constraint, the variable parameters become typed tokens with declared ranges, and every generated output has to pass the same contrast and visual-regression checks as a static theme.

## Angle A — Established

**Design as a programme.** Karl Gerstner's *Designing Programmes* (1964) defines design as choosing the elements that matter and combining them by rules. This is the conceptual root of generative identity, and [Lars Müller Publishers](https://www.lars-mueller-publishers.com/designing-programmes-0) reissued it in 2019 with explicit reference to computational design. Gerstner applied the same idea to type: his Gerstner Programm family was produced by interpolation, which anticipates variable-font axes. An [ATypI 2020 lecture](https://atypi.org/presentation/karl-gerstner-a-precursor-of-digital-graphics/) cautions that the link to digital design may reflect a shared intellectual climate rather than direct lineage.

**Fix one component, flex the rest.** Irene van Nes's [*Dynamic Identities*](https://www.issuu.com/bis_publishers/docs/dynamic_identities) (BIS, 2012) splits an identity into six components: logo, typography, colour, imagery, graphic elements and language. It groups dynamic identities into six types: Container, Wallpaper, DNA, Formula, Customised and Generative. The durable rule is that at least one component stays constant. The oldest example, the MTV "container" logo (1981), has stayed recognisable for more than 40 years.

**Algorithmic marks anchored by structure.**
- MIT Media Lab (2011, Richard The with E Roon Kang): the identity generated more than 40,000 permutations from a spotlight pattern.
- Pentagram's 2014 redesign (Michael Bierut, Aron Fay) [kept that flexibility but combined it with the simplicity](https://www.itsnicethat.com/articles/pentagram-mit) of Muriel Cooper's 1962 MIT Press mark. The result is one monogram plus group glyphs, all on a shared 7×7 grid.
- Casa da Música (Sagmeister, with Matthias Ernstberger, Ralph Ammer and Quentin Walesch) derives its logo geometry from the building's faceted form: [the building is the logo](https://sagmeister.com/work/casa-da-musica/). Custom [logo-generator software](https://www.moma.org/collection/works/145254) (2007, now in MoMA's collection) produced the variants, for example by colouring the facets from images of the performers or the music. The mark "transforms itself like a chameleon" across applications.

**Durable web layer.**
- Custom properties carry rules into every component: redefining a value at the root re-themes the whole system.
- `clamp()` fluid type is Baseline. [web.dev's "Baseline in action: fluid type"](https://web.dev/articles/baseline-in-action-fluid-type) (Miriam Suzanne, Dec 16, 2025) recommends em-bounded clamps such as `clamp(1em, 17px + 0.24vw, 1.125em)`, with the maximum well under 2.5× the minimum. It warns that viewport-only or container-only sizing is "always hostile to the user" under WCAG 1.4.4.
- Variable fonts are the runtime form of Gerstner's interpolation. Fontsmith/VBAT's [Amsteldok, described as the first variable-font logo](https://myfonts.com/a/font/content/fontsmith-and-vbat-create-the-worlds-first-variable-font-logo), and [Chantelle Pulp](https://www.creativeboom.com/inspiration/why-chantelle-pulps-new-logo-is-a-literal-embodiment-of-its-brand-values/) both pair a variable mark with a fixed companion typeface: van Nes's principle again.

## Angle B — Deprecated

**Flash-era interactive branding vanished.** Adobe announced the end of Flash in July 2017, and from January 2021 players refused all content. ["Hundreds of thousands of websites simply went blank"](https://siarchives.si.edu/blog/gone-flash), and emulation through Ruffle and Flashpoint preserves only part of that work. The lesson: brand logic tied to a proprietary runtime dies with the runtime.

**JS type-fitting was superseded by CSS.** FitText, now archived, says on its own page that [you no longer need it and can use `clamp()` with `cqi` container units](https://daverupert.com/projects/fittext/) instead. FlowType followed the same path. Container units are available in Chromium 105, Safari 16 and Firefox 110 ([Modern CSS](https://moderncss.dev/container-query-units-and-fluid-typography/)). The [container-query polyfill went into maintenance](https://developer.chrome.com/blog/cq-polyfill) once native support shipped.

**Houdini Paint stalled.** The API was never deprecated, but it never became cross-browser. As of late 2026, [caniuse](https://caniuse.com/css-paint-api) shows it in Chrome 65+ and Edge 79+, unsupported in every Firefox version, and disabled by default in Safari, around eight years after it shipped. In practice SVG, canvas, gradients, masks, `clip-path` and CSS trig functions have replaced it as the way to make generative backgrounds.

**Runtime CSS-in-JS theming is fading.** The styled-components maintainer put the library into maintenance mode in March 2025. [Sanity](https://www.sanity.io/blog/cut-styled-components-into-pieces-this-is-our-last-resort) cites incompatibility with React Server Components, and the React team now recommends static stylesheets plus custom properties for dynamic values. A [GitHub discussion](https://github.com/orgs/styled-components/discussions/5657) disputes how final "maintenance mode" is.

**SMIL was a counter-example.** Chrome's 2015 intent to deprecate SMIL was [suspended](https://groups.google.com/a/chromium.org/g/blink-dev/c/5o0yiO440LM) because path morphing had no replacement. SMIL still ships, but the platform's investment now goes to CSS and WAAPI.

## Angle C — Failed Approaches

**An open-ended mark fails as a logo.** MIT's 2011 system was replaced in October 2014 "after an extraordinarily short run". According to [Gizmodo](https://gizmodo.com/why-mit-media-lab-scrapped-its-old-logo-after-just-thre-1651927638), it "didn't work very well to introduce Media Lab's 23 distinct groups to the rest of the world". Bierut called its any-variation-represents-the-lab property both "what made it work" and its "biggest challenge". The reported problem was differentiation; reading it as the variation sitting in the part people have to remember is this note's interpretation, consistent with Pentagram's fix of one fixed monogram plus group glyphs. Melbourne's 2009 identity (Landor) drew overwhelmingly negative public reaction. It is usually credited with surviving because a [fixed "M" outline held the flexible fills](https://www.citynationplace.com/what-melbournes-flexible-design-identity-shows-us-about-the-value-of-a-logo).

**Flex without a fixed core turns into drift.** Burmann et al. separate essential from non-essential identity components. In their FRoSTA case, radical change to the essential components led to [economic failure](https://researchers.mq.edu.au/en/publications/strategy-changes-flexibility-and-brand-management-a-case-study-ap/). [Creative Bloq's "fix and flex"](https://www.creativebloq.com/design/branding/why-you-need-to-adopt-a-fix-and-flex-approach-to-branding) makes the same warning.

**Per-visit randomness breaks testing and consistency.** Visual-regression vendors name dynamic content and animation as the main causes of flaky screenshots and recommend making pages deterministic before capture ([Argos](https://argos-ci.com/blog/fix-flaky-visual-tests)). Happo's Joe Lencioni argued in the CSSWG seeded-`random()` thread (Aug 22, 2025) that seeding is ["crucial" for deterministic visual tests](https://lists.w3.org/Archives/Public/public-css-archive/2025Aug/0705.html). He proposed a `random-seed` property or meta tag; the thread does not record an outcome. The root cause is reading "generative" as "random" rather than as "derived from inputs".

**Unchecked adaptation fails accessibility.**
- WCAG [2.3.3 Animation from Interactions](https://w3c.github.io/wcag/understanding/animation-from-interactions) (AAA) requires that non-essential motion triggered by interaction can be turned off. Techniques C39 and SCR40 use `prefers-reduced-motion`, and the guidance calls decorative scroll motion non-essential.
- OKLCH generates palettes well but ["can't predict contrast"](https://uxdesign.cc/stop-using-oklch-lightness-for-your-color-scale-02025deca49d). Generated colours have to be solved against a contrast target, not assumed.

**Performance anti-patterns.**
- A variable font is usually larger than a single static weight, but can be smaller than even the few static styles a page commonly loads ([MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Fonts/Variable_fonts)). Compare the actual compressed, subsetted files the page needs rather than assuming either way ([LogRocket](https://blog.logrocket.com/variable-fonts-is-the-performance-trade-off-worth-it), MDN). Late font swaps cause CLS ([web.dev](https://web.dev/articles/font-best-practices)).
- Canvas or WebGL heroes that keep painting off-screen waste power ([WebKit](https://webkit.org/blog/8970/how-web-content-can-affect-power-usage/)).
- JS fitters force reflow. [fitty](https://www.npmjs.com/package/fitty) documents a performance penalty and debounces by 100 ms.

## Angle D — Newly Viable

**Wave 1 (2023–24, now broadly Baseline):**
- [CSS trig functions](https://web.dev/articles/css-trig-functions), in all engines since March 2023, allow radial and parametric geometry with no JS.
- [`round()`/`mod()`/`rem()`](https://web.dev/blog/css-stepped-value-functions) (Baseline 2024) snap values to a grid or type scale.
- [`@property`](https://web.dev/blog/at-property-baseline) (Baseline July 2024) makes brand parameters typed and animatable.
- Container size queries and units, `:has()`, `color-mix()`/OKLCH and `text-wrap: balance` complete the space-aware layer.

**Wave 2 (2025–26, state-aware):**
- Container style queries became Baseline with Firefox 151 in May 2026 ([web.dev, May 2026](https://web.dev/blog/web-platform-05-2026)). A component can now recompose itself based on a brand-variant token set by an ancestor.
- Scroll-driven animations became Baseline with Firefox 159 in October 2026.
- Typed arithmetic lets a container width be divided into a unitless ratio, which can then drive font axes or angles: a direct mapping from available space to brand parameters ([web.dev, Oct 2026](https://web.dev/blog/web-platform-10-2026)).
- Anchor positioning (January 2026) and same-document view transitions (October 2025) are also Baseline.
- [`shape()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape) is Baseline 2026, newly available since February 2026 (Chrome 135, Safari 18.4, Firefox 148). It gives responsive, path-like geometry for `clip-path` and `offset-path` using CSS units and math.

**Wave 3 (progressive enhancement only):**
- [`sibling-index()`/`sibling-count()`](https://web-platform-dx.github.io/web-features-explorer/features/sibling-count/) are in Chrome 138 and Safari 26.2.
- [`if()`](https://developer.chrome.com/blog/if-article) is in Chrome 137+.
- [`corner-shape`/`superellipse()`](https://developer.chrome.com/blog/implementing-corner-shape) are in Chrome.

**Real-world examples are thin.**
- [Ahmad Shadeed's 2024 redesign](https://ishadeed.com/article/redesign-2024/) uses a container-query logo.
- [Frontify Futures](https://www.creativeboom.com/insight/why-frontify-futures-brand-identity-is-so-special/) is a "living typographic system".
- Dia's [generative identity for smlxl](https://bpando.org/2023/10/12/generative-branding-tech-start-up-smlxl-by-dia/) and [Clever°Franke's ADC identity](https://www.cleverfranke.com/research/adc-brand-identity) show the studio side.

None of these document a full CSS-native generative system.

## Angle E — Emerging Trajectory

- **Interop 2026 — committed roadmap, high confidence.** [Interop 2026](https://web.dev/blog/interop-2026) (Feb 12, 2026) has every engine converging on container style queries, scroll-driven animations, cross-document view transitions, advanced `attr()`, `shape()`, `contrast-color()` and anchor positioning. Two of these matter most here: `attr()` lets content carry parameters such as `data-seed` into CSS, and `contrast-color()` gives generated colour a native black-or-white text choice (it does not enforce a contrast target).
- **`random()` / `random-item()` — shipping unevenly, medium confidence.** WebKit [introduced it](https://webkit.org/blog/17285/rolling-the-dice-with-css-random) in Safari Technology Preview in August 2025. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random) marks it "Baseline 2026, parts varying". The sharing keywords were renamed after launch. The spec now has `fixed <number>`, an explicit base in [0, 1), so a content-derived seed can be supplied, but engine support still varies.
- **`@function` — Chromium-committed; mixins are a proposal.** Custom functions shipped in [Chrome 139](https://developer.chrome.com/blog/new-in-chrome-139). Gecko and WebKit had given no signal at intent-to-ship. Brand formulas such as a type ramp or a geometry rule could become named CSS functions.
- **Gap decorations and Grid Lanes — Chromium and Safari respectively; roadmap elsewhere.** [Gap decorations](https://developer.chrome.com/blog/gap-decorations-stable) (Chrome 149) give native rule-line systems, in the Swiss/Gerstner tradition. [Grid Lanes](https://webkit.org/blog/17660/introducing-css-grid-lanes/) (masonry) shipped in Safari 26.4, with Chrome behind a flag.
- **DTCG 2025.10 — stable, high confidence.** The [Design Tokens Format Module](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/) gives portable tokens plus a Resolver module. It has no native range or constraint type, so parameter ranges would have to live in `$extensions`.
- **AI and parametric brand tooling — speculation to early market.** Figma's [AI brand-guideline generators](https://www.figma.com/resource-library/ai-brand-guidelines/) exist. [Superside](https://www.superside.com/blog/ai-brand-kit-generators) calls an AI brand kit "a starting point, not a design system". No durable engineering pattern has formed yet.

## Cross-Reference Notes

### High-Confidence Findings
- **The fixed core plus generated variation is the durable shape; identities without one struggle.** Confirmed by A (van Nes, MTV, Pentagram's MIT redesign, Chantelle's paired typeface), C (Melbourne's "M", Burmann's essential/non-essential split) and E (Superside on AI kits). MIT 2011's retirement (C) is consistent with this, though its reported cause was failing to distinguish the groups; the fixed-core reading is interpretation.
- **Fluid sizing must keep a relative (em/rem) term to respect user zoom.** Confirmed by A and B through the same web.dev source, and agreeing with C's WCAG findings.
- **Native CSS replaced JS for space-aware typography and layout.** Confirmed by B (FitText archived, CQ polyfill in maintenance), C (fitty's reflow cost) and D (container units Baseline).
- **Generative output needs determinism to be testable.** Confirmed by C (VRT vendors, Happo's CSSWG post) and E (`random()` can be seeded only through `fixed <number>`, which remains unevenly supported).
- **Solving and validating against a contrast target is the answer to generated-colour risk; `contrast-color()` is a limited native aid that only picks black or white text.** Confirmed by C (OKLCH can't predict contrast) and D/E (`contrast-color()` in Interop 2026).

### Contradictions
- **`random()` browser status.** A web.dev roundup consulted for D reports Chrome 156 stable, yet elsewhere in the same post calls it Chrome-only. E reports WebKit STP first, MDN "Baseline 2026, parts varying", and caniuse still showing Chrome unsupported. This is unresolved; treat `random()` as unreliable in any given engine until caniuse and MDN agree.
- **Container style queries' Firefox version.** web.dev's table says 149; Firefox release notes say 151. D adopted 151.
- **How final styled-components' "maintenance mode" is.** The maintainer's announcement and a GitHub discussion disagree on whether it is effectively deprecated.
- **Credit for the MIT 2011 identity.** It is variously credited to Richard The, to The with E Roon Kang, and to the studio TheGreenEyl. These are compatible (The co-founded TheGreenEyl), but the sources name it differently.

### Gaps
- **Several claims rest on secondary or vendor sources rather than primary ones**, for example the FRoSTA case (via a publication abstract), Melbourne (via City Nation Place) and variable-font performance (via LogRocket and MDN). Browser-version figures come from web.dev roundups and MDN as of December 2026.
- **Real-world CSS-native generative identities are barely documented.** D found studio case studies but no engineering write-ups. The practice is ahead of its documentation, or rarer than the discourse suggests.
- **No source addresses variable-font legibility or accessibility in brand use.**
- **"Fluid" and "living" identity is not yet a named practice** in web-engineering writing (E).
- WebGPU for brand identity was not researched.
- Nothing was found on media-query-based "responsive logos" (around 2014) being superseded by container queries.

### Inter-Angle Connections
- **B → D.** The retirement of FitText, the CQ polyfill and runtime CSS-in-JS is exactly what container units, `@property` and build-time custom properties made possible. The same parameters now live in platform CSS.
- **B → E.** Houdini Paint's stall is why the trajectory runs through standard CSS functions (`shape()`, `corner-shape`, trig, `@function`) rather than worklets. Don't build on Paint worklets.
- **C → E.** The determinism failure (C) is driving the spec work on seeded `random()` (E). The safe pattern is a seed derived from content, normalised to [0, 1) and passed as a custom property (or through `attr()`), consumed as `random(fixed var(--seed), 0, 1)` where supported, with a deterministic fallback behind `@supports` that uses `--seed` directly in `calc()`.
- **A ↔ C.** Pentagram's MIT redesign is both the established pattern (A) and the response to a failure (C). The generator survived and a fixed monogram was added; this note reads that as the missing fixed core, though the reported failure was differentiation.
- **C → D/E.** For generated-colour contrast risk (C), `contrast-color()` (Interop 2026) helps pick black or white text for a generated background, but it does not enforce a target (against `#777777` the best result is about 4.69:1, so a 7:1 target fails). Explicit contrast validation remains necessary.

## Implications for sintesis

1. **Declare Onyx's fixed core as "the accent is ink" and vary only geometry, composition and type.** Van Nes's rule (A) says one component must stay fixed, and MIT's retirement and Pentagram's fixed-monogram fix (C), as interpreted here, are consistent with it. Onyx already defines its brand as a monochrome accent, and `gems/onyx/onyx-invariants.test.ts` already enforces that every accent-role token is neutral. Extend that test file so any generative token, whatever its parameter values, still keeps accent roles neutral.
2. **Put generative parameters in `gems/onyx/tokens/*.json5` as DTCG tokens with a declared range in `$extensions`**, for example `{ "$type": "number", "$value": 0.5, "$extensions": { "org.sintesis.range": [0, 1] } }`. DTCG 2025.10 has no range type (E). Have `gems/onyx/build.ts` emit them as `@property`-registered custom properties (Baseline 2024, D) so they are typed and animatable.
3. **Make generated output deterministic.** Derive variation from a seed computed from content (a hash of the slug or title, set as `--seed` on the component) or from container size. Never use `Math.random()` or unseeded `random()`; the seeded form is `random(fixed var(--seed), ...)`. Otherwise `npm run test:storybook` and any visual snapshots go flaky (C). Add a Storybook story per seed value so each variant is a fixed specimen.
4. **Sample each parameter range in the contrast checks.** For every generated colour pair, add entries to `gems/onyx/contrast-manifest.yaml` that test the range endpoints and midpoint across all 14 themes, not just one value. Generated colour can't be assumed to pass (C). Use `contrast-color()` at runtime only as progressive enhancement until Interop 2026 lands everywhere, and note that it only chooses black or white.
5. **Set the Baseline floor.** Use freely: container size queries and units, trig, `round()`/`mod()`, `@property`, container style queries, `text-wrap` and `shape()` (with a static fallback if older browsers are targeted). Gate behind `@supports` with a static fallback: `sibling-index()`, `random()`, `if()`, `@function` and `corner-shape`. Do not use Houdini Paint worklets (B).
6. **Use em-bounded fluid type**, `clamp(<n>em, <px> + <small>vw|cqi, <m>em)` with max < 2.5× min, per web.dev (A). Never use pure `vw` or `cqi` font sizes.
7. **Wrap all ambient or scroll-driven brand motion in `@media (prefers-reduced-motion: no-preference)`** and add an axe- or story-level check that the reduced-motion variant renders a static composition (WCAG 2.3.3, C).

## Sources

- [Designing Programmes — Lars Müller Publishers](https://www.lars-mueller-publishers.com/designing-programmes-0)
- [Karl Gerstner, a precursor of digital graphics — ATypI 2020](https://atypi.org/presentation/karl-gerstner-a-precursor-of-digital-graphics/)
- [Dynamic Identities — BIS Publishers (Issuu)](https://www.issuu.com/bis_publishers/docs/dynamic_identities)
- [Pentagram's MIT Media Lab identity — It's Nice That](https://www.itsnicethat.com/articles/pentagram-mit)
- [Casa da Música — Sagmeister](https://sagmeister.com/work/casa-da-musica/)
- [Casa da Musica Identity, Logo Generator — MoMA](https://www.moma.org/collection/works/145254)
- [Baseline in action: fluid type — web.dev](https://web.dev/articles/baseline-in-action-fluid-type)
- [First variable font logo — MyFonts](https://myfonts.com/a/font/content/fontsmith-and-vbat-create-the-worlds-first-variable-font-logo)
- [Chantelle Pulp logo — Creative Boom](https://www.creativeboom.com/inspiration/why-chantelle-pulps-new-logo-is-a-literal-embodiment-of-its-brand-values/)
- [Gone Flash — Smithsonian Institution Archives](https://siarchives.si.edu/blog/gone-flash)
- [FitText — Dave Rupert](https://daverupert.com/projects/fittext/)
- [Container query units and fluid typography — Modern CSS](https://moderncss.dev/container-query-units-and-fluid-typography/)
- [Container query polyfill — Chrome for Developers](https://developer.chrome.com/blog/cq-polyfill)
- [CSS Painting API — caniuse](https://caniuse.com/css-paint-api)
- [Cut styled-components into pieces — Sanity](https://www.sanity.io/blog/cut-styled-components-into-pieces-this-is-our-last-resort)
- [styled-components maintenance discussion — GitHub](https://github.com/orgs/styled-components/discussions/5657)
- [Intent to deprecate SMIL — blink-dev](https://groups.google.com/a/chromium.org/g/blink-dev/c/5o0yiO440LM)
- [Why MIT Media Lab scrapped its old logo — Gizmodo](https://gizmodo.com/why-mit-media-lab-scrapped-its-old-logo-after-just-thre-1651927638)
- [Melbourne's flexible identity — City Nation Place](https://www.citynationplace.com/what-melbournes-flexible-design-identity-shows-us-about-the-value-of-a-logo)
- [Strategy changes, flexibility and brand management — Macquarie University](https://researchers.mq.edu.au/en/publications/strategy-changes-flexibility-and-brand-management-a-case-study-ap/)
- [Fix and flex branding — Creative Bloq](https://www.creativebloq.com/design/branding/why-you-need-to-adopt-a-fix-and-flex-approach-to-branding)
- [Fix flaky visual tests — Argos](https://argos-ci.com/blog/fix-flaky-visual-tests)
- [Seeded random values (#12072) — public-css-archive](https://lists.w3.org/Archives/Public/public-css-archive/2025Aug/0705.html)
- [Understanding SC 2.3.3 Animation from Interactions — W3C](https://w3c.github.io/wcag/understanding/animation-from-interactions)
- [Stop using OKLCH lightness for your color scale — UX Collective](https://uxdesign.cc/stop-using-oklch-lightness-for-your-color-scale-02025deca49d)
- [Variable fonts: is the performance trade-off worth it? — LogRocket](https://blog.logrocket.com/variable-fonts-is-the-performance-trade-off-worth-it)
- [Variable fonts guide — MDN](https://developer.mozilla.org/docs/Web/CSS/Guides/Fonts/Variable_fonts)
- [Font best practices — web.dev](https://web.dev/articles/font-best-practices)
- [How web content can affect power usage — WebKit](https://webkit.org/blog/8970/how-web-content-can-affect-power-usage/)
- [fitty — npm](https://www.npmjs.com/package/fitty)
- [CSS trig functions — web.dev](https://web.dev/articles/css-trig-functions)
- [CSS stepped value functions — web.dev](https://web.dev/blog/css-stepped-value-functions)
- [@property is Baseline — web.dev](https://web.dev/blog/at-property-baseline)
- [New to the web platform in May 2026 — web.dev](https://web.dev/blog/web-platform-05-2026)
- [New to the web platform in October 2026 — web.dev](https://web.dev/blog/web-platform-10-2026)
- [sibling-count() — web-features explorer](https://web-platform-dx.github.io/web-features-explorer/features/sibling-count/)
- [CSS if() — Chrome for Developers](https://developer.chrome.com/blog/if-article)
- [Implementing corner-shape — Chrome for Developers](https://developer.chrome.com/blog/implementing-corner-shape)
- [Redesign 2024 — Ahmad Shadeed](https://ishadeed.com/article/redesign-2024/)
- [Frontify Futures identity — Creative Boom](https://www.creativeboom.com/insight/why-frontify-futures-brand-identity-is-so-special/)
- [Generative branding for smlxl by Dia — BP&O](https://bpando.org/2023/10/12/generative-branding-tech-start-up-smlxl-by-dia/)
- [ADC brand identity — Clever°Franke](https://www.cleverfranke.com/research/adc-brand-identity)
- [Interop 2026 — web.dev](https://web.dev/blog/interop-2026)
- [Rolling the dice with CSS random() — WebKit](https://webkit.org/blog/17285/rolling-the-dice-with-css-random)
- [random() — MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/random)
- [shape() — MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape)
- [contrast-color() — MDN](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/contrast-color)
- [New in Chrome 139 — Chrome for Developers](https://developer.chrome.com/blog/new-in-chrome-139)
- [Gap decorations stable — Chrome for Developers](https://developer.chrome.com/blog/gap-decorations-stable)
- [Introducing CSS Grid Lanes — WebKit](https://webkit.org/blog/17660/introducing-css-grid-lanes/)
- [Design tokens specification reaches first stable version — W3C DTCG](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)
- [AI brand guidelines — Figma](https://www.figma.com/resource-library/ai-brand-guidelines/)
- [AI brand kit generators — Superside](https://www.superside.com/blog/ai-brand-kit-generators)
