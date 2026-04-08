export function formatDuration(
  createdAt: string,
  now: number = Date.now()
): string {
  const diffMs = now - new Date(createdAt).getTime();
  if (diffMs < 0) return '0m';
  const totalMinutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
}
