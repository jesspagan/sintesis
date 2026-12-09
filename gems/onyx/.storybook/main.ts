import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: '@storybook/react-vite',
  // The stories document tokens, not component props. Docgen needs TypeScript's compiler API,
  // which TypeScript 7 (this gem's tsc) doesn't ship.
  typescript: { reactDocgen: false },
}
export default config
