export const sensitiveData = (data: string) => {
  if (!data) return '';
  const length = data.length;
  if (length < 4) {
    return data;
  }
  const asterisks = '*'.repeat(length - 3);
  const lastPart = data.slice(-3);
  return `${asterisks}${lastPart}`;
};
