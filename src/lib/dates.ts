/** Dates in content are calendar dates, so always format them in UTC. */
export function formatDate(date: Date, options: { year?: boolean; weekday?: boolean } = {}): string {
  const { year = true, weekday = false } = options;
  return date.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    ...(year ? { year: 'numeric' } : {}),
    ...(weekday ? { weekday: 'long' } : {}),
  });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
