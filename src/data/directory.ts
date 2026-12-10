import type { Directory } from '../catalog.ts'
import { aied } from './aied.ts'
import { ase } from './ase.ts'
import { edm } from './edm.ts'
import { fse } from './fse.ts'
import { icer } from './icer.ts'
import { icse } from './icse.ts'
import { iticse } from './iticse.ts'
import { sigcse } from './sigcse.ts'

const conferences = [iticse, icer, sigcse, aied, edm, icse, fse, ase]

export const directory: Directory = {
  venues: conferences.flatMap((conference) => conference.venues),
  editions: conferences.flatMap((conference) => conference.editions),
  calls: conferences.flatMap((conference) => conference.calls),
}
