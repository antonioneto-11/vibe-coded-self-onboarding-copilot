<script lang="ts">
  import {alertStore} from 'Store/LocalAlertStore';

  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';

  const alertTypeToNoticeSemantic = {
    success: 'success',
    danger: 'error',
    warning: 'warning',
    info: 'info',
    brand: 'brand',
  };

  $: alertType = $alertStore?.type as string;
</script>

{#if $alertStore}
  <SectionNotice
    semantic={alertTypeToNoticeSemantic[alertType] || 'neutral'}
    data-testid="investor-confirmation-notice"
  >
    {@html $alertStore.message}
  </SectionNotice>
{/if}
