import type {ICellRendererParams} from 'ag-grid-community';
import InvestmentAmountCell from 'Catalyst/components/Table/CellComponents/InvestmentAmountCell/InvestmentAmountCell.svelte';
import NumericCell from 'Catalyst/components/Table/CellComponents/NumericCell/NumericCell.svelte';
import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';

export type MetricRendererType = 'currency' | 'percentage' | 'numeric';

const METRIC_RENDERER_TYPE: Record<string, MetricRendererType> = {
  spend: 'currency',
  cp_click: 'currency',
  cp_start: 'currency',
  cp_tofu: 'currency',
  cp_funded: 'currency',
  cp_funded_pixel: 'currency',
  cp_impressions: 'currency',
  tofu_usd: 'currency',
  funded_usd: 'currency',
  pixel_funded_usd: 'currency',
  tofu_roas: 'percentage',
  funded_roas: 'percentage',
  funded_roas_pixel: 'percentage',
  ctr: 'percentage',
  cr_starts: 'percentage',
  cr_tofu: 'percentage',
  cr_funded: 'percentage',
  funded: 'numeric',
  starts: 'numeric',
  tofu: 'numeric',
  pixel_funded: 'numeric',
  impressions: 'numeric',
  traffic: 'numeric',
};

export function getMetricRendererType(
  metric: string
): MetricRendererType | null {
  return METRIC_RENDERER_TYPE[metric] ?? null;
}

const getRendererSelector = (
  params: ICellRendererParams,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props: any
) => {
  if (params.node?.rowPinned === 'bottom') {
    return undefined;
  }
  return buildCellRendererSelector(params, Component, props);
};

const getNumericRendererSelector = (
  params: ICellRendererParams,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  createProps: (value: number | undefined) => any
) => {
  if (
    params.value === null ||
    params.value === undefined ||
    params.value === ''
  ) {
    return getRendererSelector(params, Component, createProps(undefined));
  }
  const num = Number(params.value);
  const finalValue = Number.isNaN(num) ? undefined : num;

  return getRendererSelector(params, Component, createProps(finalValue));
};

export const investmentAmountCellRenderer = (params: ICellRendererParams) => {
  return getNumericRendererSelector(params, InvestmentAmountCell, value => ({
    investmentAmount: value,
    isBold: false,
    align: 'right',
    options: {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  }));
};

export const numericCellRenderer = (params: ICellRendererParams) => {
  return getNumericRendererSelector(params, NumericCell, value => ({
    value: value,
    type: 'numeric',
    align: 'right',
  }));
};

export const percentageCellRenderer = (params: ICellRendererParams) => {
  return getNumericRendererSelector(params, NumericCell, value => ({
    value: value,
    type: 'percentage',
    align: 'right',
  }));
};

/**
 * Returns the appropriate cellRendererSelector function for a given metric field.
 * Returns undefined for unrecognized fields (e.g. dimension columns).
 */
export function getMetricCellRendererSelector(metric: string) {
  const type = getMetricRendererType(metric);
  if (!type) return undefined;

  switch (type) {
    case 'currency':
      return investmentAmountCellRenderer;
    case 'percentage':
      return percentageCellRenderer;
    case 'numeric':
      return numericCellRenderer;
  }
}
