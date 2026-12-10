import type { Directory } from '../catalog.ts'
import { aied } from './aied.ts'
import { icer } from './icer.ts'
import { iticse } from './iticse.ts'
import { sigcse } from './sigcse.ts'

const conferences = [iticse, icer, sigcse, aied]

export const directory: Directory = {
  venues: conferences.flatMap((conference) => conference.venues),
  editions: conferences.flatMap((conference) => conference.editions),
  calls: conferences.flatMap((conference) => conference.calls),
}
