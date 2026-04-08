export const collapsedTime = (date: string) => {
  const currentDate = new Date().toISOString().slice(0, 10);
  const pastDate = Date.parse(date);

  return Math.floor((Date.parse(currentDate) - pastDate) / 86400000);
};
