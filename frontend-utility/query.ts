import {
  createMutation,
  createQuery,
  keepPreviousData,
  type CreateMutationResult,
  type CreateQueryResult,
  type MutationFunction,
  type QueryKey,
} from '@tanstack/svelte-query';
import {queryClient} from 'Utility/queryClient';

interface QueryOptions {
  enabled?: boolean;
  refetchInterval?: number;
  staleTime?: number;
  keepPreviousData?: boolean;
  retry?: boolean | number;
}

export const setQuery = <TQueryFnData, TData = TQueryFnData>(
  k: QueryKey,
  func: () => Promise<TQueryFnData>,
  {
    enabled = true,
    refetchInterval = 0,
    staleTime = 0,
    keepPreviousData: keepPrev = false,
    retry,
  }: QueryOptions = {}
): CreateQueryResult<TData, Error> =>
  createQuery<TQueryFnData, Error, TData>({
    queryKey: k,
    queryFn: func,
    refetchInterval,
    enabled,
    staleTime,
    placeholderData: keepPrev ? keepPreviousData : undefined,
    ...(retry !== undefined ? {retry} : {}),
  }) as CreateQueryResult<TData, Error>;

export const setMutation = <
  TData,
  TError = Error,
  TVariables = unknown,
  TContext = unknown,
>(
  k: QueryKey,
  func: MutationFunction<TData, TVariables>
): CreateMutationResult<TData, TError, TVariables, TContext> => {
  return createMutation<TData, TError, TVariables, TContext>({
    mutationFn: async (variables: TVariables) => {
      return await func(variables);
    },
    onError: (err, variables, context) => {
      return {err, variables, context};
    },
    onSettled: () => {
      queryClient.invalidateQueries({queryKey: k});
    },
  });
};

export const invalidateQuery = (k: string[]) => {
  queryClient.invalidateQueries({queryKey: [...k]});
};
