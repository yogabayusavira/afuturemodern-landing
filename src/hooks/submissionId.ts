const submissions = new Map<string, { content: string; id: string }>()

/** Keep the ID for unchanged retries, but generate a new one after edits. */
export function getSubmissionId(form: string, data: unknown): string {
  const content = JSON.stringify(data, (key, value) => key === 'step' ? undefined : value)
  let previous = submissions.get(form)
  if (!previous || content !== previous.content) {
    previous = { content, id: crypto.randomUUID() }
    submissions.set(form, previous)
  }
  return previous.id
}

export function clearSubmissionId(form: string): void {
  submissions.delete(form)
}
