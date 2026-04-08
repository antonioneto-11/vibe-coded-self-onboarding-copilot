import {writable} from 'svelte/store';

export function sortString(
  rows: Array<unknown>,
  dir: string,
  key: string
): Array<unknown> {
  return rows.sort((a: string, b: string) =>
    dir === 'asc'
      ? ('' + a[key]).localeCompare(b[key])
      : ('' + b[key]).localeCompare(a[key])
  );
}

export function sortNumber(
  rows: Array<unknown>,
  dir: string,
  key: string
): Array<unknown> {
  return rows.sort((a, b) =>
    dir === 'asc' ? a[key] - b[key] : b[key] - a[key]
  );
}

export type GetState = {
  page?: number;
  pageIndex?: number;
  pageSize?: number;
  rows?: unknown[];
  filteredRows?: unknown[];
};

export type Context = {
  getState: () => GetState;
  setPage: (page: number, pageIndex: number) => void;
  setRows: (rows: unknown[]) => void;
};

export type filter = (row: unknown, text: string) => boolean;

export type Details = {
  originalEvent: unknown;
  key?: string | number;
  dir?: string;
  rows?: unknown[];
  preventDefault?: boolean;
  filter?: filter;
  text?: string;
  index?: number;
  page?: number;
  pageIndex?: number;
  pageSize?: number;
};

export type PaginationLabels = {
  next: string;
  previous: string;
};

export const currentSorting = writable<string>('');
