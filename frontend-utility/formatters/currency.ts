export type FormatCurrencyOptions = {
  removeZeroCents?: boolean;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
};

/**
  Given an amount in cents, converts to dollars and returns a number formatted in a string

  @param {number} cents the amount to convert into a readable format
  @param {FormatCurrencyOptions} options options to change the format of the result
  @returns {string} the formatted amount in dollars

  @example
  // returns "1,000.00"
  centsToString(100000)
  @example
  // returns "1,000"
  centsToString(100000, {removeZeroCents: true})
  @example
  // returns "1,000.20"
  centsToString(100020, {removeZeroCents: true})
*/
export const centsToString = (
  cents: number,
  options: FormatCurrencyOptions = {}
): string => {
  return dollarsToString(cents / 100, options);
};

/**
  Given an amount in dollars, returns a number formatted in a string

  @param {number} dollars the amount to change into a readable format
  @param {FormatCurrencyOptions} options options to change the format of the result
  @returns {string} the formatted amount in dollars

  @example
  // returns "10,000.00"
  dollarsToString(10000)
  @example
  // returns "10,000"
  dollarsToString(10000, {removeZeroCents: true})
  @example
  // returns "10,000.20"
  dollarsToString(10000.20, {removeZeroCents: true})
*/
export const dollarsToString = (
  dollars: number,
  options: FormatCurrencyOptions = {}
): string => {
  dollars = dollars || 0;

  const formatOptions: Intl.NumberFormatOptions = {
    minimumFractionDigits: options.minimumFractionDigits ?? 2,
    maximumFractionDigits: options.maximumFractionDigits ?? 4,
  };

  let formatted = new Intl.NumberFormat(undefined, formatOptions).format(
    dollars
  );

  const trailingZeros: number = -1 * formatOptions.minimumFractionDigits - 1;
  const roundUpto = `.${Array(formatOptions.minimumFractionDigits)
    .fill('0')
    .join('')}`;

  if (options.removeZeroCents && formatted.slice(trailingZeros) === roundUpto) {
    formatted = formatted.slice(0, trailingZeros);
  }

  return formatted;
};

export const dollarFormatter = (value: string) => `$ ${value}`;

export const formatTruncatedCurrency = (
  amount: number,
  symbol = '$'
): string => {
  const absAmount = Math.abs(amount);

  if (absAmount >= 1_000_000_000) {
    const value = amount / 1_000_000_000;
    return `${symbol}${formatCompactNumber(value)}B`;
  }

  if (absAmount >= 1_000_000) {
    const value = amount / 1_000_000;
    return `${symbol}${formatCompactNumber(value)}M`;
  }

  if (absAmount >= 1_000) {
    const value = amount / 1_000;
    return `${symbol}${formatCompactNumber(value)}K`;
  }

  return `${symbol}${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)}`;
};

const formatCompactNumber = (value: number): string => {
  const rounded = Math.round(value * 10) / 10;
  return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1);
};
