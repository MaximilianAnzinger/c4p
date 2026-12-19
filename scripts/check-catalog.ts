import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pagePaths, calls, editions, venues } from '../src/catalog.ts'
import { compare } from './catalog-review.ts'

const base = await import(resolve(process.argv[2], 'src/catalog.ts'))
const { lines, blocked } = compare(
  base,
  { calls, editions, venues },
  base.pagePaths(),
  pagePaths(),
)
console.log(lines.join('\n') || 'No catalog changes')
writeFileSync('catalog-review.txt', lines.join('\n'))
if (blocked) process.exitCode = 1
