const abbreviations = [
  ['hci', 'human computer interaction'],
  ['ml', 'machine learning'],
  ['nlp', 'natural language processing'],
] as const

function words(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}+#]+/gu, ' ')
    .trim()
}

export function keywordMatcher(query: string) {
  const tokens = words(query).split(' ').filter(Boolean)
  return (...fields: string[]) => {
    if (!tokens.length) return true
    const normalized = fields.map(words)
    const terms = normalized.flatMap((field) => field.split(' '))
    for (const [short, phrase] of abbreviations) {
      if (terms.includes(short)) terms.push(...phrase.split(' '))
      else if (
        normalized.some((field) =>
          (' ' + field + ' ').includes(' ' + phrase + ' '),
        )
      )
        terms.push(short)
    }
    return tokens.every((token) => terms.some((term) => term.startsWith(token)))
  }
}
