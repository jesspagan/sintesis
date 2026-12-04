// Builds the Onyx gem that the /onyx.html demo imports. Its dist/ isn't committed, so the
// app's dev and build scripts run this first: it installs Onyx's dependencies if they're
// missing, then rebuilds (about 3 s), so token edits always reach the demo.
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Onyx's build.ts runs on Node's built-in TypeScript type stripping
const [major, minor] = process.versions.node.split('.').map(Number)
if (major < 22 || (major === 22 && minor < 18)) {
  console.error(`Onyx needs Node >= 22.18 to build; this is Node ${process.versions.node}.`)
  process.exit(1)
}

const onyx = fileURLToPath(new URL('../../gems/onyx/', import.meta.url))
const npm = (...args) => execFileSync('npm', args, { cwd: onyx, stdio: 'inherit' })

if (!existsSync(`${onyx}node_modules`)) npm('ci')
npm('run', 'build', '--silent')
