---
name: extending-design-systems
description: Engineering a token-layer extension of an existing design system — layering, theme coverage, blast radius, and the checks that keep it honest
type: research
tags: [tokens]
---

# Extending a design system at the token layer

Produced 2026-12-03 from building [Onyx](../gems/onyx/README.md), a monochrome extension of GitHub Primer (`@primer/primitives` 11.10.0, Style Dictionary 5.8.0), checked against all 14 Primer color themes. Grounded in Primer's published package (token sources under `src/tokens/`, build modules under `dist/build/`, resolved per-theme output under `dist/docs/` and `dist/css/`) and in experiments run against them. The DTCG mechanics it builds on are covered in [dtcg-format-spec](./dtcg-format-spec.md); the case for omnichannel token systems is in [omnichannel-design-systems](./omnichannel-design-systems.md).

**how to apply:** consult before starting a new gem in `gems/`, or whenever extending, theming or white-labelling someone else's token system.

## 1. Build through the base system's own pipeline

Primer exports its Style Dictionary preset (`PrimerStyleDictionary`) and platform configs (`css`, `docJson`, …). Running the extension through them, with the base's token sources as `include` and the extension's as `source`, inherits its transforms, its output format and selectors, and its theme mechanism (`org.primer.overrides` plus a `themeOverrides` preprocessor). Re-implementing any of these risks output that differs from the base's in small ways.

The cost: the preset imports packages its npm release lists only as devDependencies (`color2k`, `colorjs.io`, `prettier`, `zod`), so the extension has to install them itself, in the base's declared ranges.

## 2. Reconstruct the theme matrix, then prove it

A base system's npm package may ship the token sources but not the build config that says which files and override keys make up each theme. Primer's doesn't, and the file names mislead. High-contrast colorblind themes fall back to the plain theme rather than to high contrast, and `dark-dimmed-high-contrast` doesn't layer the high-contrast base at all. Onyx's reconstruction is in `gems/onyx/themes.ts`, with these cases called out.

What works is building each candidate layering and **diffing it against the base's published resolved output** (`dist/docs/functional/themes/*.json`), then keeping the combination with zero drift. Keep that diff as a test (in Onyx, `primer-parity.test.ts`). It is the only thing that notices when a base upgrade changes how themes compose.

## 3. Overrides replace; aliases inherit

When a `source` token collides with an `include` token, Style Dictionary 5 replaces the whole token object. It does not deep-merge it. So an override silently discards the base's per-theme map for that token, and any per-theme tuning (high contrast, dimmed, colorblind) has to be restated or it's gone.

The way out is to **alias the base's semantic tokens rather than set raw colors**: `fgColor.accent: {fgColor.default}` inherits Primer's own value in every theme with no per-theme list. Most Onyx tokens needed no per-theme values at all. The rest needed one `dark` key, because all of Primer's dark themes fall back to `dark`.

## 4. Measure the blast radius; don't assume it

Overriding Primer's 5 accent tokens changed 18–25 Primer tokens per theme, because component tokens alias them. Two things follow:

- **Emit the whole radius, not just the overrides.** Primer's CSS keeps `var()` references only for plain aliases. Alpha-derived tokens such as `selection.bgColor` are baked to hex, so they don't follow an override at runtime. Compute the changed set by building with and without the extension, and put every changed token in the extension's CSS.
- **Snapshot the radius.** A widening or narrowing then shows up in review as a diff, instead of as a surprise in some component.

## 5. Check the result, not only the diff

A blast radius only lists what changed. It can't show what *should* have changed and didn't: base tokens that play the role being restyled but set their own literal values instead of aliasing the role's token. In Primer these included checked-control hover and active fills, outline-button text in dark themes, and several high-contrast-only borders. Together they added 24 more tokens for Onyx to override, nearly five times the original 5.

What found them was a **property scan of the resolved output**, here every token with a blue hue in any theme, triaged against the families that are blue on purpose (data-vis, labels, syntax, colorblind "success"). Encode the outcome as an invariant over the result (for Onyx: "every accent-role token is neutral"). A name-based role list was incomplete until the scan filled it in.

## 6. Contrast gates need the base's baseline

Measuring the same pairs on the base build is informative. Primer fails some of its own pairs: accent text in dark dimmed (4.3:1), checked fill against the page in five dark themes, and progress fill against the track in four. One pair was ill-posed: `button.outline.bgColor.rest` resolves to near-white in dark themes. Measure base and extension side by side before setting thresholds, so the gate tests the extension, not the base's quirks.

Two practical requirements:

- **Composite translucent colors before measuring.** Primer uses `#rrggbbaa` widely.
- **Look at it rendered.** A black progress fill on Primer's inverted dark-high-contrast track passed at 21:1, yet looked like a bar starting partway along. Pair ratios can't see that.

## 7. Package it as a peer of the base

The extension's CSS holds values resolved against one base version, so declare the base as a **peer dependency** in that version's range, and have consumers load the base's theme CSS first. Reuse the base's selectors (`data-color-mode`, `data-*-theme`) so the extension switches with the base's own theme switching.

**Confidence notes:** the Style Dictionary replace-not-merge behavior and the theme layering come from running the versions named above, not from their documentation. Both can be re-checked with `npm test` in `gems/onyx`. The parity test fails if `themes.ts` drifts from Primer's published output. The monochrome invariant fails if a replaced token kept Primer's per-theme map: `fgColor.accent` would resolve to Primer's blue in dark high contrast. Re-run both on any major upgrade of either package.

## Sources

- [`@primer/primitives` on npm](https://www.npmjs.com/package/@primer/primitives) (11.10.0) / [GitHub](https://github.com/primer/primitives): token sources in `src/tokens/`, the build preset and platforms in `dist/build/`, resolved per-theme output in `dist/docs/functional/themes/` and `dist/css/functional/themes/`
- [Style Dictionary](https://styledictionary.com/) (5.8.0) / [GitHub](https://github.com/style-dictionary/style-dictionary): `include`/`source` configuration and preprocessors
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): success criteria 1.4.3 (contrast, minimum), 1.4.6 (contrast, enhanced) and 1.4.11 (non-text contrast), and the [contrast ratio definition](https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio)
- [`gems/onyx/`](../gems/onyx/README.md) in this repo: the build, tokens and tests these findings come from
