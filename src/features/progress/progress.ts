export const STORAGE_KEY = 'rust-learning-lab-progress'

export interface Progress {
  completedLessonIds: string[]
  completedQuizIds: string[]
  lastOpenedLessonId?: string
}

export function emptyProgress(): Progress {
  return { completedLessonIds: [], completedQuizIds: [] }
}

function unique(values: unknown): string[] {
  return Array.isArray(values) ? [...new Set(values.filter((value): value is string => typeof value === 'string'))] : []
}

export function normalizeProgress(value: unknown): Progress {
  if (!value || typeof value !== 'object') return emptyProgress()
  const candidate = value as Partial<Progress>
  return {
    completedLessonIds: unique(candidate.completedLessonIds),
    completedQuizIds: unique(candidate.completedQuizIds),
    lastOpenedLessonId: typeof candidate.lastOpenedLessonId === 'string' ? candidate.lastOpenedLessonId : undefined,
  }
}

export function readProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? normalizeProgress(JSON.parse(raw)) : emptyProgress()
  } catch {
    return emptyProgress()
  }
}

export function writeProgress(progress: Progress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}
