import type {ComponentType} from 'svelte';
import ReinvestmentPromoCard from 'Components/Issuers/ReinvestmentPromoCard/ReinvestmentPromoCard.svelte';
import type {
  MonthlyTrendPoint,
  ReinvestmentBannerBlock,
} from 'Types/dynamicBlocks';

export type DynamicBlockMapPropsContext = {
  companyId: number | null;
};

export type BlockRegistryEntry<
  TData = unknown,
  TProps = Record<string, unknown>,
> = {
  component: ComponentType;
  mapProps: (data: TData, context: DynamicBlockMapPropsContext) => TProps;
};

function isValidMonthlyTrendPoint(item: unknown): item is MonthlyTrendPoint {
  return (
    typeof item === 'object' &&
    item !== null &&
    'amount' in item &&
    'month' in item &&
    typeof (item as MonthlyTrendPoint).amount === 'number' &&
    typeof (item as MonthlyTrendPoint).month === 'string'
  );
}

function toMonthlyTrendCurve(raw: unknown): MonthlyTrendPoint[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isValidMonthlyTrendPoint);
}

function reinvestmentBannerMapProps(
  data: ReinvestmentBannerBlock,
  context: DynamicBlockMapPropsContext
): Record<string, unknown> {
  return {
    companyId: context.companyId,
    forecastId: data.id,
    frozenPredictedAmount: data.frozen_predicted_amount,
    frozenOptimalMonth: data.frozen_optimal_month,
    totalPastInvestorsCount: data.total_past_investors_count,
    highPropensityCount: data.high_propensity_count,
    accreditedCount: data.accredited_count,
    whalesCount: data.whales_count,
    monthlyTrendCurve: toMonthlyTrendCurve(data.monthly_trend_curve),
    expiresAt: data.expires_at,
  };
}

export const BLOCK_REGISTRY: Record<
  string,
  BlockRegistryEntry<unknown, Record<string, unknown>>
> = {
  reinvestment_banner: {
    component: ReinvestmentPromoCard,
    mapProps: reinvestmentBannerMapProps as (
      data: unknown,
      context: DynamicBlockMapPropsContext
    ) => Record<string, unknown>,
  },
};
