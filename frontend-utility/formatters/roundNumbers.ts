export const roundedNumber = (number: number, limit = 0): number => {
  if (limit > number) return number;

  return Math.floor(number / 100) * 100;
};
