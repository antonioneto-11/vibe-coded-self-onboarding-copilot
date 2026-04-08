export {default as FilterBadgeV2} from './FilterBadgeV2.svelte';

export type FilterValueChangedCallback = (
  key: string,
  value: TextFilterValue | NumberFilterValue | DateFilterValue
) => void;

export type FilterRemovedCallback = (key: string) => void;

export interface BaseFilterBadgeV2Props {
  label: string;
  key: string;
  pending?: boolean;
  trailingIcon?: boolean | undefined;
  fitContent?: boolean;
  ping?: boolean;
  onValueChanged?: FilterValueChangedCallback;
  onFilterRemoved?: FilterRemovedCallback;
}

export interface TextFilterConfig {
  options: string[] | {key: string; label: string}[];
  searchable?: boolean;
  multiple?: boolean;
}

export interface TextFilterBadgeV2Props extends BaseFilterBadgeV2Props {
  type: 'text';
  value: string[] | null;
  config: TextFilterConfig;
}

export interface NumberFilterConfig {
  prefix?: string;
  suffix?: string;
  minPlaceholder?: string;
  maxPlaceholder?: string;
}

export interface NumberFilterBadgeV2Props extends BaseFilterBadgeV2Props {
  type: 'number';
  value: {
    min: number | null;
    max: number | null;
  } | null;
  config: NumberFilterConfig;
}

export interface DateFilterConfig {
  minPlaceholder?: string;
  maxPlaceholder?: string;
}

export interface DateFilterBadgeV2Props extends BaseFilterBadgeV2Props {
  type: 'date';
  value: {
    start: string | null;
    end: string | null;
  } | null;
  config: DateFilterConfig;
}

export type FilterBadgeV2Props =
  | TextFilterBadgeV2Props
  | NumberFilterBadgeV2Props
  | DateFilterBadgeV2Props;

export type TextFilterValue = string[] | null;
export type NumberFilterValue = {
  min: number | null;
  max: number | null;
} | null;
export type DateFilterValue = {
  start: string | null;
  end: string | null;
} | null;

export type TextFilterValueChangedCallback = (
  key: string,
  value: TextFilterValue
) => void;

export type NumberFilterValueChangedCallback = (
  key: string,
  value: NumberFilterValue
) => void;

export type DateFilterValueChangedCallback = (
  key: string,
  value: DateFilterValue
) => void;

export type MenuCloseCallback = () => void;
