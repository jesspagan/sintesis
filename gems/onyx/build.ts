/**
 * Builds Onyx on top of GitHub Primer.
 *
 * Primer's own token sources are loaded as `include` (the base) and Onyx's as `source`
 * (the extension), through Primer's exported Style Dictionary preset, so Onyx inherits
 * Primer's transforms, formats, and per-theme `org.primer.overrides` mechanism.
 *
 * Style Dictionary replaces a colliding token whole rather than merging it, so an Onyx override
 * drops Primer's `org.primer.overrides` for that token: each Onyx token states its own.
 *
 * Per theme it emits:
 * - dist/baseline/<theme>.json — every resolved color token with no Onyx tokens: proves the
 *   theme layering reproduces Primer, and is the "before" for Onyx's blast radius.
 * - dist/json/<theme>.json — the same with Onyx applied, for contrast checks.
 * - dist/blast-radius.json — per theme, every Primer token (any type) whose value Onyx changes.
 * - dist/css/<theme>.css — Onyx's tokens plus every Primer token whose value Onyx changes,
 *   with Primer's selectors; load it after `@primer/primitives/dist/css/functional/themes/<theme>.css`.
 *   Primer's CSS keeps plain aliases as `var()`, which follow Onyx at runtime, but bakes
 *   alpha-adjusted ones (e.g. `selection.bgColor`) to hex, which wouldn't, so both are re-emitted.
 */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { PrimerStyleDictionary } from '@primer/primitives/dist/build/primerStyleDictionary.js'
import { css } from '@primer/primitives/dist/build/platforms/index.js'
import type { PlatformConfig, TransformedToken } from 'style-dictionary/types'
import { themes, type Theme } from './themes.ts'

// Every path below is relative to this package, wherever the build is started from
process.chdir(fileURLToPath(new URL('.', import.meta.url)))

const PRIMER = 'node_modules/@primer/primitives/src/tokens'
const log = { warnings: 'disabled', verbosity: 'silent' } as const
const pathOf = (token: TransformedToken) => token.path.join('.')

/** Flat `{ "path.to.token": "#hex" }`, keyed by raw path so `outline-color` and `outlineColor` stay distinct. */
PrimerStyleDictionary.registerFormat({
  name: 'onyx/json-flat',
  format: ({ dictionary }) => JSON.stringify(Object.fromEntries(dictionary.allTokens.map((token) => [pathOf(token), token.$value])), null, 2) + '\n',
})

const colorJson = (destination: string, theme: Theme['theme']): PlatformConfig => ({
  buildPath: 'dist/',
  preprocessors: ['themeOverrides'],
  transforms: ['color/hex'],
  options: { themeOverrides: { theme } },
  files: [{ destination, format: 'onyx/json-flat', filter: (token: TransformedToken) => token.$type === 'color' }],
})

const resolved = async (sd: typeof PrimerStyleDictionary) =>
  new Map((await sd.getPlatformTokens('json')).allTokens.map((token: TransformedToken) => [pathOf(token), JSON.stringify(token.$value)]))

const blastRadius: Record<string, string[]> = {}

for (const { name, include, theme } of themes) {
  const primer = [...include.map((file) => `${PRIMER}/${file}`), `${PRIMER}/functional/color/**/*.json5`, `${PRIMER}/component/**/*.json5`]

  const baseline = await PrimerStyleDictionary.extend({ log, source: primer, platforms: { json: colorJson(`baseline/${name}.json`, theme) } })
  const withOnyx = await PrimerStyleDictionary.extend({ log, include: primer, source: ['tokens/**/*.json5'], platforms: { json: colorJson(`json/${name}.json`, theme) } })

  const before = await resolved(baseline)
  const after = await resolved(withOnyx)
  const changed = new Set<string>([...before.keys()].filter((path) => before.get(path) !== after.get(path)))
  blastRadius[name] = [...changed].sort()

  // Primer's themed CSS file config, narrowed to Onyx's tokens and its blast radius
  const cssPlatform = css(`css/${name}.css`, undefined, 'dist/', { themed: true, theme })
  const [themedFile] = cssPlatform.files ?? []
  const onyxCss = await withOnyx.extend({
    platforms: {
      css: { ...cssPlatform, files: [{ ...themedFile, filter: (token: TransformedToken) => token.isSource === true || changed.has(pathOf(token)) }] },
    },
  })

  await Promise.all([baseline.buildAllPlatforms(), withOnyx.buildAllPlatforms(), onyxCss.buildPlatform('css')])
}
writeFileSync('dist/blast-radius.json', JSON.stringify(blastRadius, null, 2) + '\n')
console.log(`Built ${themes.length} Onyx themes into dist/`)
