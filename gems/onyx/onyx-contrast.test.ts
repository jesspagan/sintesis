import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { collectContrastChecks, contrastRatio, parseRequiredRatio, resolveToken, type TokenTree } from '../../app/src/contrast-utils.ts'
import { themes } from './themes.ts'

const manifest = parse(readFileSync(new URL('./contrast-manifest.yaml', import.meta.url), 'utf8')) as TokenTree
const checks = collectContrastChecks(manifest)

const cases = themes.flatMap(({ name }) => {
  const tokens = JSON.parse(readFileSync(new URL(`./dist/json/${name}.json`, import.meta.url), 'utf8')) as TokenTree
  const highContrast = name.endsWith('high-contrast')
  return checks.map((check) => ({ ...check, themeName: name, tokens, required: (highContrast && check.requiredHighContrast) || check.required }))
})

/** Every manifest pair, in every Primer theme, with Onyx applied. Run `npm run build` first. */
describe('Onyx contrast', () => {
  it.each(cases)('$path meets $required in $themeName', ({ foreground, background, backdrop, required, tokens }) => {
    const ratio = contrastRatio(
      resolveToken(foreground, tokens),
      resolveToken(background, tokens),
      backdrop === undefined ? undefined : resolveToken(backdrop, tokens),
    )
    expect(ratio).toBeGreaterThanOrEqual(parseRequiredRatio(required))
  })
})
