import {QueryClient} from '@tanstack/svelte-query';

// Create and export a singleton QueryClient
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      enabled: true,
    },
  },
});
