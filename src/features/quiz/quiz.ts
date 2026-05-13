export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase()
}

export function stripRustComments(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
}

export function gradeShortAnswer(value: string, answers: string[]): boolean {
  const normalized = normalizeAnswer(value)
  return answers.map(normalizeAnswer).includes(normalized)
}

export function gradeCodeCompletion(code: string, requiredTokens: string[]): boolean {
  const uncommented = stripRustComments(code)
  return requiredTokens.every((token) => uncommented.includes(token))
}
