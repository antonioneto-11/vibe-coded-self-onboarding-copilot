export const rootFontSize = parseFloat(
  getComputedStyle(document.documentElement).fontSize
);

export const remToInt = (rem: string): number => {
  return parseFloat(rem) * rootFontSize;
};

export const pxToInt = (px: string): number => {
  return parseFloat(px);
};

export const pxToRem = (px: string): number => {
  return parseFloat(px) / rootFontSize;
};
