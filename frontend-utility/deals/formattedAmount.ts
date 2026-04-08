export const formattedAmount = (
  symbol: string,
  amount: number,
  currency: string
) => {
  let roundedAmount: string;
  if (amount > 999 && amount < 1000000) {
    roundedAmount = `${(amount / 1000).toFixed(2)}K`;
  } else if (amount >= 1000000) {
    roundedAmount = `${(amount / 1000000).toFixed(2)}M`;
  } else if (amount < 1000) {
    roundedAmount = `${amount.toFixed(2)}`;
  }

  return `${symbol}${roundedAmount} ${currency}`;
};
