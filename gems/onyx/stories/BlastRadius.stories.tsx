import type { Meta, StoryObj } from '@storybook/react-vite'
import blastRadius from '../dist/blast-radius.json'
import type { ThemeName } from './themes.ts'

type Resolved = Record<string, string>
const onyxJson = import.meta.glob<Resolved>('/dist/json/*.json', {
  import: 'default',
})
const primerJson = import.meta.glob<Resolved>('/dist/baseline/*.json', {
  import: 'default',
})

function Swatch({ color }: { color: string | undefined }) {
  return (
    <span className="swatch">
      <span className="swatch-chip" style={{ background: color }} />
      <code>{color ?? '—'}</code>
    </span>
  )
}

type Colors = { theme: ThemeName; primer: Resolved; withOnyx: Resolved }

function BlastRadiusTable({ colors }: { colors: Colors }) {
  // The JSON holds color tokens only; composites such as focus.outline have no swatch
  const changed = blastRadius[colors.theme].filter((path) => path in colors.withOnyx)

  return (
    <table>
      <caption style={{ textAlign: 'left', marginBottom: '0.5rem' }}>
        {changed.length} Primer colors Onyx changes in {colors.theme}
      </caption>
      <thead>
        <tr>
          <th scope="col">Token</th>
          <th scope="col">Primer</th>
          <th scope="col">Onyx</th>
        </tr>
      </thead>
      <tbody>
        {changed.map((path) => (
          <tr key={path}>
            <th scope="row">
              <code>{path}</code>
            </th>
            <td>
              <Swatch color={colors.primer[path]} />
            </td>
            <td>
              <Swatch color={colors.withOnyx[path]} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/**
 * Every Primer color token whose resolved value Onyx changes in the toolbar's theme, from the
 * build's `dist/blast-radius.json`. Both columns are static values, so the Onyx toggle doesn't
 * change them.
 */
const meta = {
  title: 'Onyx/Blast radius',
  loaders: [
    async ({ globals }) => {
      const theme: ThemeName = globals.theme ?? 'light'
      const [primer, withOnyx] = await Promise.all([
        primerJson[`/dist/baseline/${theme}.json`](),
        onyxJson[`/dist/json/${theme}.json`](),
      ])
      return { colors: { theme, primer, withOnyx } }
    },
  ],
  render: (_args, { loaded }) => <BlastRadiusTable colors={loaded.colors} />,
} satisfies Meta

export default meta

export const BlastRadius: StoryObj<typeof meta> = {}
