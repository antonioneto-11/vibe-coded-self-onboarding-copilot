<script lang="ts">
  import {onMount} from 'svelte';
  import {goto} from '$app/navigation';

  // PROTOTYPE ONLY — root redirects to the first prototype screen
  onMount(() => {
    goto('/onboarding/new-customer/welcome');
  });
</script>
