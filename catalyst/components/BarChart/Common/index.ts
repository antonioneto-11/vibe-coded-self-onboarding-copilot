import {
  popoverSlotsBaseBoxShadow,
  popoverSlotsBaseSurface,
  popoverSlotsBaseBorderRadius,
  popoverSlotsLabelColor,
  popoverSlotsLabelTypography,
  popoverSlotsHeaderSurface,
  popoverSlotsLabelFontWeight,
  popoverVariantsSizeSmLabelTypography,
  popoverVariantsSizeSmHeaderItemSpacing,
  popoverSlotsBaseStroke,
  popoverVariantsSizeSmHeaderPy,
  popoverVariantsSizeSmHeaderPx,
  popoverSlotsHeaderPx,
} from 'Catalyst/tokens/output/popover';

export const popOver = {
  box: {
    shadow: popoverSlotsBaseBoxShadow,
    bg: popoverSlotsBaseSurface,
    radius: popoverSlotsBaseBorderRadius,
    color: popoverSlotsLabelColor,
    typography: popoverSlotsLabelTypography,
    border: `1px solid ${popoverSlotsBaseStroke}`,
    transform: 'translate(-50%, -100%)',
    arrow: {
      color: popoverSlotsBaseStroke,
      bg: popoverSlotsBaseSurface,
      style:
        'top: 100%; left: 50%; transform: translateX(-50%); position: absolute; margin-top: -0.630rem;',
    },
  },
  value: {
    fw: popoverSlotsLabelFontWeight,
    margin: `${popoverVariantsSizeSmHeaderPy} ${popoverVariantsSizeSmHeaderPx} ${popoverVariantsSizeSmHeaderPy}`,
  },
  title: {
    bg: popoverSlotsHeaderSurface,
    gap: popoverVariantsSizeSmHeaderItemSpacing,
    border: `${popoverSlotsBaseBorderRadius} ${popoverSlotsBaseBorderRadius} 0 0`,
    padding: `${popoverVariantsSizeSmHeaderPy} ${popoverVariantsSizeSmHeaderPx}`,
  },
  description: {
    typography: popoverVariantsSizeSmLabelTypography,
    margin: `${popoverVariantsSizeSmHeaderPy} ${popoverVariantsSizeSmHeaderPx} ${popoverSlotsHeaderPx}`,
  },
};
