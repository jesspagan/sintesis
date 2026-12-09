import blastRadius from '../dist/blast-radius.json'

export type ThemeName = keyof typeof blastRadius

export const themes = Object.keys(blastRadius) as ThemeName[]

/** An unknown name, e.g. from a hand-edited URL, falls back to light instead of failing the story. */
export const toTheme = (value: unknown): ThemeName =>
  themes.find((theme) => theme === value) ?? 'light'

/** Primer's theme CSS selects on data-color-mode plus data-<mode>-theme, with underscores. */
export const themeAttributes = (theme: ThemeName) => {
  const mode = theme.startsWith('dark') ? 'dark' : 'light'
  return {
    'data-color-mode': mode,
    [`data-${mode}-theme`]: theme.replace(/-/g, '_'),
  }
}
