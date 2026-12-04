import { readFileSync } from 'node:fs'
import { themes } from './themes.ts'

/**
 * Tokens that carry Primer's accent role: Onyx renders all of them in ink. Names alone don't
 * find them all; the component entries came from scanning resolved output for blue hues.
 */
const ACCENT_ROLE = [
  /accent/i,
  /^control\.checked\./,
  /^controlKnob\.borderColor\.checked$/,
  /^focus\./,
  /^fgColor\.link$/,
  /^selection\./,
  /^codeMirror\.selection\./,
  /^progressBar\.bgColor\.accent$/,
  /^button\.outline\./,
  /^buttonCounter\.outline\./,
  /^reactionButton\.selected\./,
  /^selectMenu\.bgColor\.active$/,
  /^diffBlob\.hunkNum\./,
  /^treeViewItem\.leadingVisual\.iconColor\.rest$/,
]

/**
 * Max RGB channel spread (0–255) still read as neutral. Primer's grays are slightly blue
 * (dark fgColor.muted is #9198a1, spread 16); its accent blues spread 100+.
 */
const NEUTRAL_SPREAD = 24

const spread = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16))
  return Math.max(r, g, b) - Math.min(r, g, b)
}

/**
 * Onyx's brand rule: the accent role is achromatic in every theme. A blast-radius snapshot
 * can't catch a Primer token Onyx *failed* to change (its value is the same before and
 * after), so this checks the result, not the diff. Run `npm run build` first.
 */
describe.each(themes)('$name', ({ name }) => {
  it('renders every accent-role token in a neutral', () => {
    const tokens = JSON.parse(readFileSync(new URL(`./dist/json/${name}.json`, import.meta.url), 'utf8')) as Record<string, string>
    const chromatic = Object.entries(tokens)
      .filter(([path, value]) => ACCENT_ROLE.some((role) => role.test(path)) && value.startsWith('#') && spread(value) > NEUTRAL_SPREAD)
      .map(([path, value]) => `${path} ${value}`)
    expect(chromatic).toEqual([])
  })
})
