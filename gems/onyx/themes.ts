/**
 * Primer's 14 color themes: which base-color files each layers, and the
 * `org.primer.overrides` keys it reads ([theme, fallback]). Primer doesn't publish this
 * config in its npm package, so it's mirrored here and verified by `primer-parity.test.ts`,
 * which fails if a Primer upgrade changes how a theme resolves.
 *
 * Non-obvious cases, found by diffing against Primer's published output: high-contrast
 * colorblind themes fall back to the plain theme, not to high-contrast, and
 * dark-dimmed-high-contrast doesn't layer the high-contrast base file at all.
 */
export type Theme = { name: string; include: string[]; theme: [string, string?] }

const light = ['base/color/light/light.json5', 'base/color/light/display-light.json5']
const lightHighContrast = [...light, 'base/color/light/light.high-contrast.json5']
const dark = ['base/color/dark/dark.json5', 'base/color/dark/display-dark.json5']
const darkHighContrast = [...dark, 'base/color/dark/dark.high-contrast.json5']
const darkDimmed = [...dark, 'base/color/dark/dark.dimmed.json5']

export const themes: Theme[] = [
  { name: 'light', include: light, theme: ['light'] },
  { name: 'light-high-contrast', include: lightHighContrast, theme: ['light-high-contrast', 'light'] },
  { name: 'light-colorblind', include: light, theme: ['light-protanopia-deuteranopia', 'light'] },
  { name: 'light-colorblind-high-contrast', include: lightHighContrast, theme: ['light-protanopia-deuteranopia-high-contrast', 'light'] },
  { name: 'light-tritanopia', include: light, theme: ['light-tritanopia', 'light'] },
  { name: 'light-tritanopia-high-contrast', include: lightHighContrast, theme: ['light-tritanopia-high-contrast', 'light'] },
  { name: 'dark', include: dark, theme: ['dark'] },
  { name: 'dark-high-contrast', include: darkHighContrast, theme: ['dark-high-contrast', 'dark'] },
  { name: 'dark-dimmed', include: darkDimmed, theme: ['dark-dimmed', 'dark'] },
  { name: 'dark-dimmed-high-contrast', include: darkDimmed, theme: ['dark-dimmed-high-contrast', 'dark'] },
  { name: 'dark-colorblind', include: dark, theme: ['dark-protanopia-deuteranopia', 'dark'] },
  { name: 'dark-colorblind-high-contrast', include: darkHighContrast, theme: ['dark-protanopia-deuteranopia-high-contrast', 'dark'] },
  { name: 'dark-tritanopia', include: dark, theme: ['dark-tritanopia', 'dark'] },
  { name: 'dark-tritanopia-high-contrast', include: darkHighContrast, theme: ['dark-tritanopia-high-contrast', 'dark'] },
]
