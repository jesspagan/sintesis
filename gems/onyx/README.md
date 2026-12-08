# Onyx

A token-layer extension of [GitHub Primer](https://primer.style/primitives): **Primer in monochrome, where the accent is ink.** Links, focus rings, checked controls, selection, progress bars and outline buttons go from Primer's blue to black in light themes and near-white in dark themes. Onyx also adds a few `onyx.*` tokens for a deep-black "stone" surface.

It is built and checked against all 14 Primer color themes (light, dark, dark dimmed, and their high-contrast and colorblind variants).

## Use it

```sh
npm install       # Node >= 22.18: build.ts runs without a compile step
npm test          # builds dist/, then runs every check
npm run storybook # builds dist/, then opens the specimens on :6007
npm run test:storybook  # renders every story in Chromium and fails on axe violations
```

The Storybook toolbar picks any of the 14 Primer themes and turns Onyx on or off. The repo root's `pnpm storybook` shows it beside `@sintesis/ui`.

Load Primer's theme CSS, then Onyx's for the same theme. Both use Primer's selectors (`data-color-mode`, `data-light-theme`, `data-dark-theme`):

```css
@import '@primer/primitives/dist/css/functional/themes/light.css';
@import '@sintesis/onyx/css/light.css';
```

`@primer/primitives` is a peer dependency: Onyx's CSS holds values resolved against one Primer version, so pair it with that version. The [app](../../app/README.md) has a live demo at `/onyx.html`.

## How it's built

| File | Role |
| --- | --- |
| `tokens/*.json5` | Onyx's tokens, in Primer's DTCG format |
| `themes.ts` | How Primer layers its 14 themes (base files plus override fallbacks), mirrored because Primer's npm package doesn't publish it |
| `build.ts` | Runs Primer's own Style Dictionary preset with Primer as `include` and Onyx as `source` |
| `contrast-manifest.yaml` | Color pairs and the WCAG ratios they must meet |

Per theme, the build writes:

- `dist/css/<theme>.css` — Onyx's tokens plus every Primer token whose value Onyx changes
- `dist/json/<theme>.json` — every resolved color, with Onyx applied
- `dist/baseline/<theme>.json` — the same without Onyx
- `dist/blast-radius.json` — which Primer tokens Onyx changes, per theme

## Rules for Onyx tokens

- **Alias Primer's semantic tokens, not raw colors.** `fgColor.accent: {fgColor.default}` picks up Primer's own value in every theme, including high contrast and dimmed, with no per-theme list to maintain.
- **An override replaces Primer's token whole.** Style Dictionary doesn't merge a `source` token into the `include` token at the same path. So Primer's `org.primer.overrides` for that token disappear, and any per-theme value has to be restated.
- **Fallbacks group the keys.** Every dark theme falls back to `dark`, so one `dark` key covers all seven. Light high-contrast themes fall back to `light`, so they need their own keys.

## The checks

`npm test` runs four kinds of check over all 14 themes:

1. **Baseline parity.** The build without Onyx matches Primer's published colors exactly. This proves `themes.ts` is right, and fails if a Primer upgrade changes how themes layer.
2. **Blast radius.** A snapshot of which Primer tokens Onyx changes (35–40 per theme). A wider or narrower radius shows up as a snapshot diff to review.
3. **Contrast.** Every pair in `contrast-manifest.yaml` meets its WCAG ratio, with 7:1 for text in high-contrast themes. Translucent colors are composited over the surface underneath before measuring.
4. **Brand invariant.** Every accent-role token is a neutral. This catches what the blast radius can't: a Primer token Onyx *should* have changed but didn't.

## What building it found

- **Primer's CSS keeps `var()` references only for plain aliases.** Tokens derived with alpha, such as `selection.bgColor`, are baked into hex in Primer's CSS, so overriding the token they derive from doesn't change them at runtime. That's why Onyx's CSS re-emits its whole blast radius, not just its own tokens.
- **Some accent uses don't alias the accent.** Primer sets its own blue for checked-control hover and active fills, outline-button text in dark themes, and several high-contrast borders. Overriding `fgColor.accent` and `bgColor.accent.*` alone left them blue. A scan of resolved colors for blue hues found them; `tokens/control.json5` and `tokens/components.json5` cover them.
- **Primer's theme layering isn't what the file names suggest.** High-contrast colorblind themes fall back to the plain theme, not to high contrast. `dark-dimmed-high-contrast` doesn't layer the high-contrast base file at all. Diffing against Primer's published output was the only reliable way to find this.
- **Primer fails some of its own pairs.** Accent text in dark dimmed is 4.3:1. The checked-control fill against the page is under 3:1 in five dark themes. The progress fill against its track is 2.0–2.1:1 in four dark themes. Onyx clears all three.

## Known gaps

- **Links rely on underlines.** In Onyx, links are the same color as body text, so they need an underline to be told apart (WCAG 1.4.1). The demo underlines them; any UI using Onyx must too.
- **Focus rings on emphasis fills.** The ring has the same color as `bgColor.accent.emphasis` in light themes, so on an ink-filled control it's only visible beside the control. Primer has the same 1:1 case with its blue. This isn't in the manifest.
- **`button.outline.bgColor.rest` in dark themes.** It resolves to near-white in Primer, so the manifest checks outline-button text against `button.default.bgColor.rest` instead.
- **Stone in dark themes.** The surface is nearly the page color, so only its vein border sets it apart.
