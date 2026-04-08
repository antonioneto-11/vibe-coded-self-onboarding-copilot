import type {FactoryOpts} from 'imask';

export const moneyMask = (
  forceDecimals = true,
  currencySymbol = '$'
): FactoryOpts => ({
  lazy: false,
  mask: `${currencySymbol}num`,
  blocks: {
    num: {
      mask: Number,
      scale: 2,
      thousandsSeparator: ',',
      padFractionalZeros: forceDecimals,
      normalizeZeros: true,
      radix: '.',
      mapToRadix: ['.'],
    },
  },
});

export const numberOfSecurities = (
  amount: number,
  pricePerSecurity: number
) => {
  return Math.ceil(amount / pricePerSecurity);
};

export const investmentAmount = (
  numberOfSecurities: number,
  pricePerSecurity: number
) => {
  return numberOfSecurities * pricePerSecurity;
};

export const centsToDollars = (amountCents: number) => {
  return Math.ceil(amountCents) / 100;
};
