import {tv} from 'tailwind-variants';
import {
  verticalBarSlotsBarContainerDefault,
  verticalBarSlotsBarContainerHover,
  verticalBarSlotsBarContainerResizingW,
  verticalBarSlotsBarContainerResizingH,
  verticalBarSlotsLabelColor,
  verticalBarSlotsLabelHover,
  verticalBarSlotsLabelTypography,
  verticalBarSlotsLabelFontWeight,
  verticalBarSlotsLabelResizingW,
  verticalBarSlotsLabelResizingH,
  verticalBarSlotsLabelTextOverflow,
  verticalBarSlotsBarWidth,
  verticalBarSlotsBarHeight,
  verticalBarSlotsBarResizingW,
  verticalBarSlotsBarResizingH,
  verticalBarSlotsLabelContainerPx,
  verticalBarSlotsLabelContainerPy,
  verticalBarSlotsLabelContainerLayout,
  verticalBarSlotsLabelContainerResizingW,
  verticalBarSlotsLabelContainerResizingH,
  verticalBarSlotsLabelContainerRotate,
  verticalBarSlotsBaseLayout,
  verticalBarSlotsBaseResizingW,
  verticalBarSlotsBaseResizingH,
  verticalBarBaseBorderRadius,
  verticalBarBaseScale,
  verticalBarBaseBarValue,
} from 'Catalyst/tokens/output/bar-chart/vertical-bar.js';
import {
  dataColorSetsDefaultDefaultDefault,
  dataColorSetsDefaultDefaultHover,
  dataColorSetsColorSet1DataPoint1Default,
  dataColorSetsColorSet1DataPoint1Hover,
  dataColorSetsColorSet1DataPoint2Default,
  dataColorSetsColorSet1DataPoint2Hover,
  dataColorSetsColorSet1DataPoint3Default,
  dataColorSetsColorSet1DataPoint3Hover,
  dataColorSetsColorSet1DataPoint4Default,
  dataColorSetsColorSet1DataPoint4Hover,
  dataColorSetsColorSet1DataPoint5Default,
  dataColorSetsColorSet1DataPoint5Hover,
} from 'Catalyst/tokens/output/bar-chart/data-color-sets.js';
import {
  verticalBarSetSlotsAxisLabelsTypography,
  verticalBarSetSlotsAxisLabelsFontWeight,
  verticalBarSetSlotsAxisLabelsColor,
  verticalBarSetSlotsAxisLinesColor,
} from 'Catalyst/tokens/output/bar-chart/vertical-bar-set.js';

export const vBarChartClasses: VerticalBarChartClasses = tv({
  base: `
    rounded-[length:--vertical-bar-base-border-radius]
    focus:[--tw-ring-color:--vertical-bar-base-focus-ring-color]
    focus:ring-[--vertical-bar-base-focus-ring-width]
  `,
  variants: {
    style: {
      label: `
          text-[--vertical-bar-slots-label-color]
          text-[--vertical-bar-slots-label-typography]
          font-[--vertical-bar-slots-label-font-weight]
          w-[--vertical-bar-slots-label-resizing-w]
          h-[--vertical-bar-slots-label-resizing-h]
          overflow-[--vertical-bar-slots-label-text-overflow]
        `,
    },
  },
});

export const vBarChartJs: VBarChartJs = {
  axis: {
    labels: {
      typography: verticalBarSetSlotsAxisLabelsTypography,
      fontWeight: verticalBarSetSlotsAxisLabelsFontWeight,
      color: verticalBarSetSlotsAxisLabelsColor,
    },
    lines: {
      color: verticalBarSetSlotsAxisLinesColor,
    },
  },
  base: {
    layout: verticalBarSlotsBaseLayout,
    resizingW: verticalBarSlotsBaseResizingW,
    resizingH: verticalBarSlotsBaseResizingH,
    borderRadius: verticalBarBaseBorderRadius,
    scale: verticalBarBaseScale,
    barValue: verticalBarBaseBarValue,
  },
  barContainer: {
    default: {
      bgColor: verticalBarSlotsBarContainerDefault,
    },
    hover: {
      bgColor: verticalBarSlotsBarContainerHover,
    },
    resizingW: verticalBarSlotsBarContainerResizingW,
    resizingH: verticalBarSlotsBarContainerResizingH,
  },
  bar: {
    width: verticalBarSlotsBarWidth,
    height: verticalBarSlotsBarHeight,
    resizingW: verticalBarSlotsBarResizingW,
    resizingH: verticalBarSlotsBarResizingH,
  },
  label: {
    color: verticalBarSlotsLabelColor,
    hover: verticalBarSlotsLabelHover,
    typography: verticalBarSlotsLabelTypography,
    fontWeight: verticalBarSlotsLabelFontWeight,
    resizingW: verticalBarSlotsLabelResizingW,
    resizingH: verticalBarSlotsLabelResizingH,
    textOverflow: verticalBarSlotsLabelTextOverflow,
    container: {
      px: verticalBarSlotsLabelContainerPx,
      py: verticalBarSlotsLabelContainerPy,
      layout: verticalBarSlotsLabelContainerLayout,
      resizingW: verticalBarSlotsLabelContainerResizingW,
      resizingH: verticalBarSlotsLabelContainerResizingH,
      rotate: verticalBarSlotsLabelContainerRotate,
    },
  },
};

export const dataColorSets = {
  default: dataColorSetsDefaultDefaultDefault,
  hover: dataColorSetsDefaultDefaultHover,
  point1Default: dataColorSetsColorSet1DataPoint1Default,
  point1Hover: dataColorSetsColorSet1DataPoint1Hover,
  point2Default: dataColorSetsColorSet1DataPoint2Default,
  point2Hover: dataColorSetsColorSet1DataPoint2Hover,
  point3Default: dataColorSetsColorSet1DataPoint3Default,
  point3Hover: dataColorSetsColorSet1DataPoint3Hover,
  point4Default: dataColorSetsColorSet1DataPoint4Default,
  point4Hover: dataColorSetsColorSet1DataPoint4Hover,
  point5Default: dataColorSetsColorSet1DataPoint5Default,
  point5Hover: dataColorSetsColorSet1DataPoint5Hover,
};

type VerticalBarChartClasses = {
  base: string;
  variants: {
    style: {
      label: string;
    };
  };
};

type VBarChartJs = {
  axis: {
    labels: {
      typography: string;
      fontWeight: string;
      color: string;
    };
    lines: {
      color: string;
    };
  };
  base: {
    layout: string;
    resizingW: string;
    resizingH: string;
    borderRadius: string;
    scale: string;
    barValue: string;
  };
  barContainer: {
    default: {
      bgColor: string;
    };
    hover: {
      bgColor: string;
    };
    resizingW: string;
    resizingH: string;
  };
  bar: {
    width: string;
    height: string;
    resizingW: string;
    resizingH: string;
  };
  label: {
    color: string;
    hover: string;
    typography: string;
    fontWeight: string;
    resizingW: string;
    resizingH: string;
    textOverflow: string;
    container: {
      px: string;
      py: string;
      layout: string;
      resizingW: string;
      resizingH: string;
      rotate: string;
    };
  };
};
