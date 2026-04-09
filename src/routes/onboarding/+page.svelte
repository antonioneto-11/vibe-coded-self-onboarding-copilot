<script lang="ts">
  import {onMount} from 'svelte';
  import {goto} from '$app/navigation';

  // PROTOTYPE ONLY — /onboarding redirects to the first screen
  onMount(() => {
    goto('/onboarding/new-customer/welcome');
  });
</script>
