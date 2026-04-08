import {
  horizontalBarSlotsBarContainerDefault,
  horizontalBarSlotsBarContainerHover,
  horizontalBarSlotsBarHeight,
} from 'Catalyst/tokens/output/bar-chart/horizontal-bar.js';
import {
  hBarListItemSlotsLabelTypography,
  hBarListItemSlotsLabelFontWeight,
  hBarListItemSlotsLabelColor,
  hBarListItemSlotsLabelWidth,
  hBarListItemSlotsBarValueTypography,
  hBarListItemSlotsBarValueFontWeight,
  hBarListItemSlotsBarValueWidth,
  hBarListItemSlotsActionWrapperWidth,
  hBarListItemSlotsContentWrapperItemSpacing,
  hBarListItemSlotsBasePy,
  hBarListItemSlotsBasePl,
  hBarListItemSlotsBasePr,
  hBarListItemSlotsBaseBorderRadius,
  hBarListItemVariantsHoverBaseColor,
} from 'Catalyst/tokens/output/bar-chart/h-bar-list-item.js';

import {remToInt} from 'Catalyst/utility/unit_convertions';

export const hBarChartJs: HBarChartJs = {
  bar: {
    height: horizontalBarSlotsBarHeight,
    container: {
      default: {
        bgColor: horizontalBarSlotsBarContainerDefault,
      },
      hover: {
        bgColor: horizontalBarSlotsBarContainerHover,
      },
    },
  },
  listItem: {
    label: {
      typography: hBarListItemSlotsLabelTypography,
      fontWeight: hBarListItemSlotsLabelFontWeight,
      color: hBarListItemSlotsLabelColor,
      width: remToInt(hBarListItemSlotsLabelWidth),
    },
    barValue: {
      typography: hBarListItemSlotsBarValueTypography,
      fontWeight: hBarListItemSlotsBarValueFontWeight,
      width: remToInt(hBarListItemSlotsBarValueWidth),
    },
    actionWrapper: {
      width: remToInt(hBarListItemSlotsActionWrapperWidth),
    },
    contentWrapper: {
      itemSpacing: remToInt(hBarListItemSlotsContentWrapperItemSpacing),
    },
    base: {
      padding: `${hBarListItemSlotsBasePy} ${hBarListItemSlotsBasePr} ${hBarListItemSlotsBasePy} ${hBarListItemSlotsBasePl}`,
      borderRadius: hBarListItemSlotsBaseBorderRadius,
      paddingHPx:
        remToInt(hBarListItemSlotsBasePl) + remToInt(hBarListItemSlotsBasePr),
    },
    variants: {
      hover: {
        base: {
          color: hBarListItemVariantsHoverBaseColor,
        },
      },
    },
  },
};

type HBarChartJs = {
  bar: {
    height: string;
    container: {
      default: {
        bgColor: string;
      };
      hover: {
        bgColor: string;
      };
    };
  };
  listItem: {
    label: {
      typography: string;
      fontWeight: string;
      color: string;
      width: number;
    };
    barValue: {
      typography: string;
      fontWeight: string;
      width: number;
    };
    actionWrapper: {
      width: number;
    };
    contentWrapper: {
      itemSpacing: number;
    };
    base: {
      padding: string;
      borderRadius: string;
      paddingHPx: number;
    };
    variants: {
      hover: {
        base: {
          color: string;
        };
      };
    };
  };
};

type Action = {
  label: string;
  onClick: () => void;
};

export type HorizontalBarChartDataRow = {
  label: string;
  value: number;
  action?: Action;
};
