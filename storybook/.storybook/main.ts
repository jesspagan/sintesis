import type { StorybookConfig } from '@storybook/react-vite'

// Each package keeps its own Storybook and toolchain (@sintesis/ui: pnpm, React 18, Vite 6;
// Onyx: npm, TypeScript 7). This one composes them into one sidebar.
const config: StorybookConfig = {
  stories: ['../*.mdx'],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  typescript: { reactDocgen: false },
  refs: (_config, { configType }) =>
    configType === 'DEVELOPMENT'
      ? {
          ui: { title: '@sintesis/ui', url: 'http://localhost:6006' },
          onyx: { title: 'Onyx', url: 'http://localhost:6007' },
        }
      : {
          // `pnpm build` puts both Storybooks beside this one, so the build works under any path
          ui: { title: '@sintesis/ui', url: './ui' },
          onyx: { title: 'Onyx', url: './onyx' },
        },
}
export default config
