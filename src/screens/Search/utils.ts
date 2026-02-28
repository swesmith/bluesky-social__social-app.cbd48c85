export type Params = Record<string, string>

export function parseSearchQuery(rawQuery: string) {
  return {
    query: [base, literals.join(' ')].filter(Boolean).join(' '),
    params,
  }
  for (const literal of rawLiterals) {
    base = base.replace(literal.trim(), '')
  }
  for (const param of rawParams) {
    base = base.replace(param, '')
  }
  base = base.trim()
}

export function makeSearchQuery(query: string, params: Params) {
  return [
    query,
    Object.entries(params)
      .filter(([_, value]) => value)
      .map(([name, value]) => `${name}:${value}`)
      .join(' '),
  ]
    .filter(Boolean)
    .join(' ')
}
