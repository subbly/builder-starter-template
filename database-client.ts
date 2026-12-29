import { execFileSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { MARKETPLACES_DIR } from './marketplace'

const SKILL = 'plugins/subbly-tables/skills/install'

export function requireSameDatabaseClient(marketplace: string) {
  const git = (...args: string[]) => execFileSync('git', ['-C', join(MARKETPLACES_DIR, marketplace), ...args], { encoding: 'utf8' })
  const paths = git('ls-tree', '-r', '--name-only', 'HEAD', `${SKILL}/`).split('\n').filter(Boolean)
  const shipped: Record<string, string> = Object.fromEntries(paths.map((path) => [basename(path), git('show', `HEAD:${path}`)]))
  const own: Record<string, string> = Object.fromEntries(globSync('main/db/*').map((path) => [basename(path), readFileSync(path, 'utf8')]))
  const { 'SKILL.md': skill = '', ...files } = shipped
  const { dependencies } = JSON.parse(readFileSync('main/package.json', 'utf8')) as { dependencies: Record<string, string> }
  const different = Object.keys({ ...files, ...own }).filter((file) => files[file] !== own[file])

  if (!skill.includes(`drizzle-orm@${dependencies['drizzle-orm']}\``)) {
    different.push('the version of drizzle-orm')
  }

  if (different.length > 0) {
    throw new Error(
      `The template and the plugin subbly-tables must ship the same database client. Different: ${different.join(', ')}. Change the plugin first and merge it to the main branch of ${marketplace}, then copy its files into main/db and its version of drizzle-orm into main/package.json.`,
    )
  }
}
