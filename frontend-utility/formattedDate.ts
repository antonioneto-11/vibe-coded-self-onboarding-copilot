export const formattedDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export const formattedStandardDate = (date: string) =>
  new Date(date)
    .toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
    })
    .replace(/,/g, '');

export const formattedShortDate = (date: Date, includeYear = true) =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(includeYear && {year: 'numeric'}),
  });
