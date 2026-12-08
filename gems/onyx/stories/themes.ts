import type blastRadius from '../dist/blast-radius.json'

export type ThemeName = keyof typeof blastRadius

/** Primer's theme CSS selects on data-color-mode plus data-<mode>-theme, with underscores. */
export const themeAttributes = (theme: ThemeName) => {
  const mode = theme.startsWith('dark') ? 'dark' : 'light'
  return {
    'data-color-mode': mode,
    [`data-${mode}-theme`]: theme.replace(/-/g, '_'),
  }
}
