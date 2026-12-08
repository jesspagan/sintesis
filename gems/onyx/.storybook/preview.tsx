import type { Decorator, Loader, Preview } from '@storybook/react-vite'
import { useLayoutEffect, type ReactNode } from 'react'
import blastRadius from '../dist/blast-radius.json'
import { themeAttributes, type ThemeName } from '../stories/themes.ts'
import '../stories/specimens.css'

// Loaded per theme on demand, as in the app's /onyx.html demo: all 14 themes together run past 2 MB.
// Primer's theme CSS is scoped to its own data-* selectors, so once loaded it can stay.
const primerCss = import.meta.glob(
  '/node_modules/@primer/primitives/dist/css/functional/themes/*.css',
)
// Onyx CSS as text, so the toolbar can add and remove it
const onyxCss = import.meta.glob<string>('/dist/css/*.css', {
  query: '?inline',
  import: 'default',
})

/** Loads the toolbar theme's CSS before the story renders, so play functions and axe see the final page. */
const loadTheme: Loader = async ({ globals }) => {
  const theme: ThemeName = globals.theme ?? 'light'
  const [, css] = await Promise.all([
    primerCss[`/node_modules/@primer/primitives/dist/css/functional/themes/${theme}.css`](),
    onyxCss[`/dist/css/${theme}.css`](),
  ])
  return { theme, onyxCss: css }
}

function ThemeFrame({
  theme,
  css,
  onyx,
  children,
}: {
  theme: ThemeName
  css: string
  onyx: boolean
  children: ReactNode
}) {
  // A layout effect, so Onyx's CSS is in place before the first paint and the play function
  useLayoutEffect(() => {
    if (!onyx) return
    const style = document.createElement('style')
    style.dataset.onyx = theme
    style.textContent = css
    document.head.append(style)
    return () => style.remove()
  }, [theme, css, onyx])

  return (
    <div className="onyx-page" {...themeAttributes(theme)}>
      {children}
    </div>
  )
}

const withTheme: Decorator = (Story, { globals, loaded }) => (
  <ThemeFrame theme={loaded.theme} css={loaded.onyxCss} onyx={globals.onyx !== 'off'}>
    <Story />
  </ThemeFrame>
)

const preview: Preview = {
  loaders: [loadTheme],
  decorators: [withTheme],
  initialGlobals: { theme: 'light', onyx: 'on' },
  globalTypes: {
    theme: {
      description: 'Primer theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: Object.keys(blastRadius),
        dynamicTitle: true,
      },
    },
    onyx: {
      description: 'Apply Onyx over Primer',
      toolbar: {
        title: 'Onyx',
        icon: 'contrast',
        items: [
          { value: 'on', title: 'Onyx on' },
          { value: 'off', title: 'Primer only' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: 'fullscreen',
    // 'error' fails the Vitest run on axe violations
    a11y: { test: 'error' },
  },
}
export default preview
