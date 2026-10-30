let previousContent = ''
let previousId = ''

/** Keep the ID for unchanged retries, but generate a new one after edits. */
export function getSubmissionId(data: unknown): string {
  const content = JSON.stringify(data)
  if (content !== previousContent || !previousId) {
    previousContent = content
    previousId = crypto.randomUUID()
  }
  return previousId
}
