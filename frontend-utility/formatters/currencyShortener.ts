export const nFormatter = (num: number, digits: number): string => {
  const lookup = [
    {value: 1, symbol: ''},
    {value: 1e3, symbol: 'K'},
    {value: 1e6, symbol: 'M'},
    {value: 1e9, symbol: 'B'},
  ];
  const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
  const item = lookup
    .slice()
    .reverse()
    .find(e => {
      return num >= e.value;
    });
  return item
    ? `${(num / item.value).toFixed(digits).replace(rx, '$1')}${item.symbol}`
    : '0';
};

export const nDollarFormatter = (value: number, digits: number) => {
  const formatted = nFormatter(value, digits);

  return `$${formatted}`;
};
