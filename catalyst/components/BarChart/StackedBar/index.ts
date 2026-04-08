import {
  hStackedBarSlotsBaseColor,
  hStackedBarSlotsBasePx,
  hStackedBarSlotsBasePy,
  hStackedBarSlotsBaseItemSpacing,
  hStackedBarSlotsSegmentHeight,
} from 'Catalyst/tokens/output/bar-chart/h-stacked-bar.js';

import {remToInt} from 'Catalyst/utility/unit_convertions';

export const stackedBar = {
  barContainer: {
    borderColor: hStackedBarSlotsBaseColor,
    px: remToInt(hStackedBarSlotsBasePx),
    py: remToInt(hStackedBarSlotsBasePy),
    itemSpacing: -remToInt(hStackedBarSlotsBaseItemSpacing),
    height: remToInt(hStackedBarSlotsSegmentHeight),
    borderHeight:
      remToInt(hStackedBarSlotsSegmentHeight) +
      remToInt(hStackedBarSlotsBasePy),
  },
};
