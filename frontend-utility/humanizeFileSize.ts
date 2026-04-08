export const humanizeFileSize = (size: number) => {
  return (size / 1024 ** 2).toFixed(2);
};

/**
 * Roughly equivalent to rails helper number_to_human_size, prefer using that when
 * possible. For sizes local in the browser this produces a similar, if not identical output.
 *
 * @param size size in bytes
 * @returns human readable format of the size
 */
export const humanizeFileSizeWithUnits = (size: number) => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];

  let unitIndex = size === 0 ? 0 : Math.floor(Math.log(size) / Math.log(1024));
  if (units.length - 1 < unitIndex) unitIndex = units.length - 1;

  // precision 3 matches ruby default precision, parseFloat cleans up exponential representations
  const convertedSize = parseFloat(
    (size / 1024 ** unitIndex).toPrecision(3)
  ).toString();
  return `${convertedSize} ${units[unitIndex]}`;
};
