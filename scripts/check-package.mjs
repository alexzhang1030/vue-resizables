import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const [packed] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { encoding: 'utf8' }))
const paths = new Set(packed.files.map(file => file.path))

for (const subpath of ['.', './style']) {
  for (const target of Object.values(manifest.exports[subpath])) {
    if (!paths.has(target.replace(/^\.\//, '')))
      throw new Error(`Package export ${subpath} is missing from the tarball: ${target}`)
  }
}
