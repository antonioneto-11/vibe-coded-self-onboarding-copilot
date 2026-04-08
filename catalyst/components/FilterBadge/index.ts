import type {Class} from 'Catalyst/class';
import {default as FilterBadge} from './FilterBadge.svelte';

export type FilterItem = {
  key?: string;
  value: string;
  checked: boolean;
};

export type Filter = {
  value: string;
  label: string;
};

export enum FilterCondition {
  EQUALS = '=',
  GREATER_THAN = '>',
  GREATER_THAN_OR_EQUAL = '>=',
  LESS_THAN = '<',
  LESS_THAN_OR_EQUAL = '<=',
  NOT_EQUAL = '!=',
}

export interface FilterBadgeEvents {
  filterRemoved: {filter: string};
  addOption: {filter: string; value: string; condition: FilterCondition};
  removeOption: {filter: string; value: string};
  bulkSelect: {filter: string; values: string[]};
}

export type FilterBadgeOwnProps = Partial<{
  filter: Filter;
  filterAvailableValues: string[] | {key: string; label: string}[];
  searchable: boolean;
  multiple: boolean;
  pending: boolean;
  trailingIcon: boolean | undefined;
  fitContent: boolean;
  ping: boolean;
  showBulkActions: boolean;
  defaultCheckedValues: string[];
}>;

export type FilterBadgeProps = FilterBadgeOwnProps & Class;

export {FilterBadge};
