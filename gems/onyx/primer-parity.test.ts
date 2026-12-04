import { readFileSync } from 'node:fs'
import { themes } from './themes.ts'

type Resolved = Record<string, string>
type PrimerDocs = Record<string, { path: string[]; value: unknown; $type?: string; type?: string }>

const read = <T>(file: string): T => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8')) as T

/** Primer's docs spell a few legacy paths in kebab case (`color.ansi.black-bright`); its source uses camelCase. */
const camel = (path: string) => path.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())

/**
 * The extension's two guarantees. Run `npm run build` first.
 * 1. `themes.ts` layers Primer exactly as Primer does: the Onyx-free baseline build matches
 *    Primer's published per-theme output for every color token.
 * 2. Onyx's blast radius is deliberate: the Primer tokens whose value Onyx changes are
 *    snapshotted, so widening or narrowing it shows up in review as a snapshot diff.
 */
describe.each(themes)('$name', ({ name }) => {
  const baseline = read<Resolved>(`./dist/baseline/${name}.json`)

  it('baseline matches Primer for every color token', () => {
    const primer = read<PrimerDocs>(`./node_modules/@primer/primitives/dist/docs/functional/themes/${name}.json`)
    const drift = Object.values(primer)
      .filter((token) => (token.$type ?? token.type) === 'color' && typeof token.value === 'string')
      .map((token) => ({ path: token.path.join('.'), primer: String(token.value).toLowerCase() }))
      .map((entry) => ({ ...entry, baseline: (baseline[entry.path] ?? baseline[camel(entry.path)])?.toLowerCase() }))
      .filter(({ primer, baseline }) => primer !== baseline)
    expect(drift).toEqual([])
  })

  it('changes only the expected Primer tokens', () => {
    expect(read<Record<string, string[]>>('./dist/blast-radius.json')[name]).toMatchSnapshot()
  })
})
