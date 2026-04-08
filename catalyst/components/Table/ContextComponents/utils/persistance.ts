import {parseLocalStorage} from './localStorage';
import {parseQueryParams} from './queryParams';
import type {Filter} from './tableContext';

export const getPersistedOptions = (options: {
  enableQueryParams: boolean;
  filterDefinitions: Filter[];
  localStorageContextKey: string | null;
}) => {
  const {
    enableQueryParams,
    filterDefinitions = [],
    localStorageContextKey,
  } = options;

  const initialQueryParams = parseQueryParams(
    enableQueryParams,
    filterDefinitions
  );

  const isBaseQueryParams =
    (initialQueryParams.search ?? '') === '' &&
    Object.keys(initialQueryParams.filterValues ?? {}).length <= 0 &&
    (initialQueryParams.page ?? 0) === 0;

  const initialLocalStorageFilters = parseLocalStorage({
    localStorageContextKey,
    filterDefinitions,
  });

  const initialFilterValues = isBaseQueryParams
    ? initialLocalStorageFilters.filterValues
    : initialQueryParams.filterValues;

  const initialSearchTerm = isBaseQueryParams
    ? initialLocalStorageFilters.search
    : initialQueryParams.search;

  const initialPage = initialQueryParams.page;

  return {
    initialFilterValues,
    initialSearchTerm,
    initialPage,
  };
};
