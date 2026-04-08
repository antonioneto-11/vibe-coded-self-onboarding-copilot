import {tv, type VariantProps} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {themeQuartz, iconSetMaterial} from 'ag-grid-community';
import {
  agGridAccentColor,
  agGridBorderColor,
  agGridBorderRadius,
  agGridRowVerticalPaddingScale,
  agGridCellHorizontalPaddingScale,
  agGridCellTextColor,
  agGridSpacing,
  agGridCheckboxIndeterminateBackgroundColor,
  agGridCheckboxUncheckedBorderColor,
  agGridFontFamily,
  agGridHeaderTypography,
  agGridHeaderFontWeight,
  agGridHeaderHeight,
  agGridHeaderBackgroundColor,
  agGridHeaderRowBorder,
  agGridHeaderTextColor,
  agGridIconSize,
  agGridRowBorder,
  agGridWrapperBorder,
  agGridWrapperBorderRadius,
  agGridTypography,
  agGridBackgroundColor,
} from '../../tokens/output/table/ag-grid';
import {tableFooterRowSlotsBaseHeight} from '../../tokens/output/table/table-footer-row';
import {
  tableHeadCellDefaultVariantsSortAscendingIconGlyph,
  tableHeadCellDefaultVariantsSortDescendingIconGlyph,
  tableHeadCellDefaultSlotsIconDensity,
  tableHeadCellDefaultSlotsIconSize,
} from '../../tokens/output/table/table-head-cell-default';

// Convert rem to pixels for footer height (used for pinned bottom row)
export const TABLE_FOOTER_HEIGHT =
  parseFloat(tableFooterRowSlotsBaseHeight) * 16;

const extractRemValue = (typography: string): string => {
  const match = typography.match(/(\d+\.?\d*)rem/);
  return `${match[1]}rem`;
};

const toBoolean = (value: string): boolean => {
  return value.toLowerCase() === 'true';
};

type TableBaseProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  rowData: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columnDefs: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  summaryFooter?: any;
};

type QuartzMaterialTheme = typeof themeQuartz;
type ThemeWithParts = ReturnType<QuartzMaterialTheme['withPart']>;
type TableThemeType = ReturnType<ThemeWithParts['withParams']>;

export const tableTheme: TableThemeType = themeQuartz
  .withPart(iconSetMaterial)
  .withParams({
    spacing: agGridSpacing,
    rowVerticalPaddingScale: parseInt(agGridRowVerticalPaddingScale),
    cellHorizontalPaddingScale: parseInt(agGridCellHorizontalPaddingScale),
    accentColor: agGridAccentColor,
    borderColor: agGridBorderColor,
    borderRadius: agGridBorderRadius,
    cellTextColor: agGridCellTextColor,
    checkboxIndeterminateBackgroundColor:
      agGridCheckboxIndeterminateBackgroundColor,
    checkboxUncheckedBorderColor: agGridCheckboxUncheckedBorderColor,
    fontFamily: agGridFontFamily,
    headerBackgroundColor: agGridHeaderBackgroundColor,
    headerFontSize: extractRemValue(agGridHeaderTypography),
    headerFontWeight: parseInt(agGridHeaderFontWeight),
    headerHeight: agGridHeaderHeight,
    headerRowBorder: toBoolean(agGridHeaderRowBorder),
    headerTextColor: agGridHeaderTextColor,
    iconSize: parseInt(agGridIconSize),
    rowBorder: toBoolean(agGridRowBorder),
    wrapperBorder: toBoolean(agGridWrapperBorder),
    wrapperBorderRadius: agGridWrapperBorderRadius,
    fontSize: extractRemValue(agGridTypography),
    backgroundColor: agGridBackgroundColor,
  });

export const table = tv({
  slots: {
    base: [
      'w-full h-full ag-theme-quartz',
      // Root styles
      '[&_.ag-root]:mb-0',
      // Floating top styles
      '[&_.ag-floating-top.ag-invisible]:h-0',
      '[&_.ag-floating-top.ag-invisible]:min-h-0',
      '[&_.ag-floating-top.ag-invisible]:border-none',
    ],
    headerCell: [
      '[&.ag-header-cell-focus]:outline-transparent',
      '[&.ag-header-cell-focus]:border-transparent',
    ],
    cell: [
      '[&.ag-cell-focus]:outline-transparent',
      '[&.ag-cell-focus]:border-transparent',
    ],
    row: [],
    rowClickable: [
      'cursor-pointer',
      '[&.ag-row-focus]:bg-[var(--ag-row-hover-color)]',
    ],
    groupRow: [
      'bg-[#f5f8fd]',
      '[&.ag-row-hover]:bg-[#f5f8fd]',
      '[&.ag-row-focus]:bg-[#f5f8fd]',
      '[&.ag-row-focus]:!outline-transparent',
      '[&.ag-row-focus]:!border-transparent',
      '[&.ag-row-selected]:bg-[#f5f8fd]',
      '[&.ag-row-hover::before]:opacity-0',
    ],
    footerRow: [
      'bg-[var(--table-footer-row-slots-base-bg-color)]',
      '[&.ag-row-hover]:bg-[var(--table-footer-row-slots-base-bg-color)]',
      '[&.ag-row-focus]:bg-[var(--table-footer-row-slots-base-bg-color)]',
      '[&.ag-row-selected]:bg-[var(--table-footer-row-slots-base-bg-color)]',
      '[&.ag-row-hover::before]:opacity-0',
      '!cursor-default',
    ],
    footerCell: [
      '[&.ag-cell-focus]:outline-transparent',
      '[&.ag-cell-focus]:border-transparent',
      'font-[--table-footer-cell-slots-cell-value-font-weight]',
    ],
    icon: [
      'flex items-center justify-center h-full',
      'text-[var(--table-head-cell-default-slots-icon-size)]',
    ],
  },
});

export type TableProps = TableBaseProps & Class;

export type TableTVProps = VariantProps<typeof table>;

export type TableTheme = {
  colors: {
    border: string;
    text: string;
    background: string;
    hover: string;
    selected: string;
  };
  font: {
    family: string;
    size: string;
    weight: string;
  };
  spacing: {
    padding: string;
  };
  headerHeight: number;
};

export const sortAscendingIconGlyph =
  tableHeadCellDefaultVariantsSortAscendingIconGlyph;
export const sortDescendingIconGlyph =
  tableHeadCellDefaultVariantsSortDescendingIconGlyph;
export const sortIconDensity = tableHeadCellDefaultSlotsIconDensity;
export const sortIconSize = tableHeadCellDefaultSlotsIconSize;
