import {NEAR_ZERO_THRESHOLD} from 'Catalyst/components/Table/CellComponents/NumericCell/NumericCell.svelte';

export const DELTA_COLORS = {
  positive: [
    'rgba(16, 185, 129, 0.26)',
    'rgba(16, 185, 129, 0.157)',
    'rgba(16, 185, 129, 0.129)',
    'rgba(16, 185, 129, 0.094)',
  ],
  negative: [
    'rgba(239, 68, 68, 0.26)',
    'rgba(239, 68, 68, 0.157)',
    'rgba(239, 68, 68, 0.129)',
    'rgba(239, 68, 68, 0.094)',
  ],
} as const;

export const DELTA_COLUMNS = [
  'delta_spend',
  'delta_traffic',
  'delta_starts',
  'delta_tofu',
  'delta_tofu_amount',
  'delta_funded',
  'delta_funded_amount',
] as const;
type DeltaColumn = (typeof DELTA_COLUMNS)[number];

function parseNumericValue(value: unknown): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const num =
    typeof value === 'string' ? Number.parseFloat(value) : Number(value);
  return Number.isNaN(num) ? null : num;
}

export function getDeltaCellStyle(value: number | null | undefined): {
  backgroundColor?: string;
} {
  const numericValue = parseNumericValue(value);

  if (numericValue === null || Math.abs(numericValue) < NEAR_ZERO_THRESHOLD) {
    return {};
  }

  const isPositivePerformance = numericValue > 0;

  const absValue = Math.abs(numericValue);
  const colorPalette = isPositivePerformance
    ? DELTA_COLORS.positive
    : DELTA_COLORS.negative;

  let colorIndex: number;
  if (absValue >= 0.76) {
    colorIndex = 0;
  } else if (absValue >= 0.51) {
    colorIndex = 1;
  } else if (absValue >= 0.26) {
    colorIndex = 2;
  } else {
    colorIndex = 3;
  }

  return {backgroundColor: colorPalette[colorIndex]};
}

export function isDeltaColumn(field: string): boolean {
  return DELTA_COLUMNS.includes(field as DeltaColumn);
}
