const FORMATTED_MASKS = {
  US: '***-**-****',
  CA: '***-***-***',
  UK: '**-******-*',
  DEFAULT: '********',
};

const extractLastFourDigits = (tin = ''): string =>
  tin.replace(/[^a-zA-Z0-9]/g, '').slice(-4);

export const maskTin = (tin = '', countryCode = 'DEFAULT'): string => {
  const lastFourDigits = extractLastFourDigits(tin);

  if (!lastFourDigits) return tin;

  const mask =
    FORMATTED_MASKS?.[countryCode as keyof typeof FORMATTED_MASKS] ||
    FORMATTED_MASKS.DEFAULT;
  const maskChars = mask.split('');
  let digitIndex = 0;

  for (
    let i = maskChars.length - 1;
    i >= 0 && digitIndex < lastFourDigits.length;
    i--
  ) {
    if (maskChars[i] === '*') {
      maskChars[i] = lastFourDigits[lastFourDigits.length - 1 - digitIndex];
      digitIndex++;
    }
  }

  return maskChars.join('');
};
