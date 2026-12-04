import { defineConfig, type Plugin } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { parse } from 'yaml'
import { fileURLToPath } from 'node:url'

function yamlPlugin(): Plugin {
  return {
    name: 'yaml',
    transform(code, id) {
      if (!id.endsWith('.yaml') && !id.endsWith('.yml')) return
      return `export default ${JSON.stringify(parse(code))}`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), yamlPlugin()],
  build: {
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        onyx: fileURLToPath(new URL('./onyx.html', import.meta.url)),
      },
    },
  },
  test: {
    globals: true,
  },
})
