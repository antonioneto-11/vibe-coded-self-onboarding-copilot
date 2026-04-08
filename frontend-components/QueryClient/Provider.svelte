<script lang="ts">
  import {QueryClientProvider} from '@tanstack/svelte-query';
  import {queryClient} from 'Utility/queryClient';
</script>

<QueryClientProvider client={queryClient}>
  <slot />
</QueryClientProvider>
