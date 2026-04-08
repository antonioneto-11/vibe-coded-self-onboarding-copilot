/**
 * CPT Benchmarking Utility
 *
 * Provides functionality to calculate benchmark rankings and colors for campaign metrics
 * within groups. Supports visual comparison using a green-to-white gradient.
 *
 * @module utility/cpt/benchmarking
 */

import type {CampaignRowData} from './types';

/**
 * Benchmark color palette - green gradient with 4 shades
 * Index 0 = best performance (darkest green)
 * Index 3 = 4th best performance (lightest green)
 */
export const BENCHMARK_COLORS = [
  'rgba(16, 185, 129, 0.26)', // Darkest green - Rank 1 (#10B98142, 26%)
  'rgba(16, 185, 129, 0.157)', // Medium-dark - Rank 2 (#10B98128, 15.7%)
  'rgba(16, 185, 129, 0.129)', // Medium-light - Rank 3 (#10B98121, 12.9%)
  'rgba(16, 185, 129, 0.094)', // Lightest green - Rank 4 (#10B98118, 9.4%)
] as const;

/**
 * Metric classification: which direction indicates better performance
 */
export const METRIC_DIRECTION: Record<string, 'higher' | 'lower'> = {
  // Higher is better (positive metrics)
  tofu_roas: 'higher',
  funded_roas: 'higher',
  funded_roas_pixel: 'higher',
  funded: 'higher',
  starts: 'higher',
  tofu: 'higher',
  tofu_usd: 'higher',
  funded_usd: 'higher',
  pixel_funded: 'higher',
  pixel_funded_usd: 'higher',
  impressions: 'higher',
  traffic: 'higher',
  ctr: 'higher',
  cr_starts: 'higher',
  cr_tofu: 'higher',
  cr_funded: 'higher',

  // Lower is better (cost metrics)
  spend: 'lower',
  cp_click: 'lower',
  cp_start: 'lower',
  cp_tofu: 'lower',
  cp_funded: 'lower',
  cp_funded_pixel: 'lower',
  cp_impressions: 'lower',
};

export const BENCHMARKABLE_METRICS = [
  'tofu_roas',
  'funded_roas',
  'funded_roas_pixel',
  'funded',
  'starts',
  'tofu',
  'tofu_usd',
  'funded_usd',
  'pixel_funded',
  'pixel_funded_usd',
  'impressions',
  'traffic',
  'ctr',
  'cr_starts',
  'cr_tofu',
  'cr_funded',
  'spend',
  'cp_click',
  'cp_start',
  'cp_tofu',
  'cp_funded',
  'cp_funded_pixel',
  'cp_impressions',
] as const;

/**
 * Check if a metric should be benchmarked
 */
export function isBenchmarkableMetric(metric: string): boolean {
  return metric in METRIC_DIRECTION;
}

/**
 * Get the performance direction for a metric
 */
export function getMetricDirection(metric: string): 'higher' | 'lower' {
  return METRIC_DIRECTION[metric] || 'higher';
}

/**
 * Parse a numeric value from campaign data
 * Handles both number and string types, as well as null/undefined
 */
export function parseNumericValue(value: unknown): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const num = typeof value === 'string' ? parseFloat(value) : Number(value);
  return Number.isNaN(num) ? null : num;
}

/**
 * Core ranking logic: sorts rows by metric performance and assigns benchmark colors
 * to the top 4 performers (handling ties). Reusable across grouped campaigns and reporting.
 *
 * @param entries - Array of {id, value} pairs with valid (non-null) numeric values
 * @param metric - The metric field name (used to determine sort direction)
 * @returns Map of row identifier to background color (only for top 4 performers)
 */
export function rankAndAssignColors(
  entries: {id: string; value: number}[],
  metric: string
): Map<string, string> {
  const colors = new Map<string, string>();

  if (entries.length === 0) {
    return colors;
  }

  // Sort by performance (better performers first)
  const isHigherBetter = getMetricDirection(metric) === 'higher';
  const sorted = entries.sort((a, b) =>
    isHigherBetter ? b.value - a.value : a.value - b.value
  );

  // Assign colors to top 4 performers, handling ties
  // Tied values get the same rank/color
  let uniqueRank = 0;

  for (let i = 0; i < sorted.length; i++) {
    const item = sorted[i];
    const currentValue = item.value;

    // Check if this is a new unique rank (different value from previous)
    if (i === 0 || sorted[i - 1].value !== currentValue) {
      uniqueRank = i === 0 ? 0 : uniqueRank + 1;

      // Stop if we've exceeded the top 4 unique ranks
      if (uniqueRank >= BENCHMARK_COLORS.length) {
        break;
      }
    }

    colors.set(item.id, BENCHMARK_COLORS[uniqueRank]);
  }

  return colors;
}

/**
 * Calculate benchmark colors for a specific metric within a group
 *
 * @param campaigns - Array of campaign data rows from the same group
 * @param metric - The metric field name to benchmark
 * @returns Map of campaign_group_id to background color (only for top 4 performers)
 */
export function calculateBenchmarkColors(
  campaigns: CampaignRowData[],
  metric: string
): Map<string, string> {
  if (!isBenchmarkableMetric(metric)) {
    return new Map();
  }

  const entries = campaigns
    .map(campaign => ({
      id: campaign.campaign_group_id,
      value: parseNumericValue(campaign[metric as keyof CampaignRowData]),
    }))
    .filter((item): item is {id: string; value: number} => item.value !== null);

  return rankAndAssignColors(entries, metric);
}

/**
 * Create a cache key that includes row data to ensure cache invalidation
 * when data changes. Uses row identifiers and metric values to create a stable signature.
 *
 * @param scope - Cache scope identifier (e.g. groupId for grouped campaigns, dimension for reporting)
 * @param rowEntries - Array of {id, value} pairs representing each row's identifier and metric value
 * @param metric - The metric field name to benchmark
 */
export function createCacheKey(
  scope: string | null,
  rowEntries: {id: string; value: unknown}[],
  metric: string
): string {
  const dataSignature = rowEntries
    .map(entry => `${entry.id}:${entry.value ?? 'null'}`)
    .sort()
    .join('|');

  return `${scope || 'default'}_${metric}_${dataSignature}`;
}

/**
 * Cache for benchmark calculations to avoid recalculating on every cell render
 * Key format: `${groupId}_${metric}_${dataSignature}`
 */
export const benchmarkCache = new Map<string, Map<string, string>>();

/**
 * Get or calculate benchmark colors for a metric within a group (with caching)
 *
 * @param groupId - The group identifier
 * @param campaigns - Array of campaign data rows from the group
 * @param metric - The metric field name to benchmark
 * @returns Map of campaign_group_id to background color
 */
export function getBenchmarkColors(
  groupId: string | null,
  campaigns: CampaignRowData[],
  metric: string
): Map<string, string> {
  const rowEntries = campaigns.map(campaign => ({
    id: campaign.campaign_group_id,
    value: campaign[metric as keyof CampaignRowData],
  }));

  const cacheKey = createCacheKey(groupId, rowEntries, metric);

  if (benchmarkCache.has(cacheKey)) {
    return benchmarkCache.get(cacheKey)!;
  }

  const colors = calculateBenchmarkColors(campaigns, metric);
  benchmarkCache.set(cacheKey, colors);

  return colors;
}

/**
 * Clear the benchmark cache (useful when data refreshes)
 */
export function clearBenchmarkCache(): void {
  benchmarkCache.clear();
}

/**
 * Get the benchmark color for a specific campaign and metric
 *
 * @param campaignGroupId - The campaign group ID
 * @param groupId - The group identifier
 * @param campaigns - Array of campaign data rows from the group
 * @param metric - The metric field name
 * @returns Background color string or undefined if not in top 4
 */
export function getBenchmarkColor(
  campaignGroupId: string,
  groupId: string | null,
  campaigns: CampaignRowData[],
  metric: string
): string | undefined {
  const colors = getBenchmarkColors(groupId, campaigns, metric);
  return colors.get(campaignGroupId);
}

/**
 * Gets benchmark color for a cell based on pre-calculated benchmarks in row data.
 * Works for both grouped campaigns and flat reporting rows.
 *
 * @param params - AG Grid cell class params
 * @param field - The metric field name
 * @returns Style object with background color if benchmarking applies
 */
export const getBenchmarkCellStyle = (
  params: {node?: {group?: boolean}; data?: Record<string, unknown>},
  field: string
): {backgroundColor?: string} => {
  if (params.node?.group) {
    return {};
  }

  if (!isBenchmarkableMetric(field)) {
    return {};
  }

  const benchmarks = params.data?._benchmarks;
  if (!benchmarks || typeof benchmarks !== 'object') {
    return {};
  }

  const color = (benchmarks as Record<string, string>)[field];
  return color ? {backgroundColor: color} : {};
};
