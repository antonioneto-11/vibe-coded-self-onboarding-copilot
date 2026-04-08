<script lang="ts">
  import {onMount} from 'svelte';
  import {currentEnterpriseId, userPermission} from 'Store/enterpriseStore';
  import type {EnterpriseSettingsParams} from 'Store/enterpriseStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import TabBar from 'Components/Enterprise/Settings/TabBar.svelte';

  export let enterpriseSettingsParams: EnterpriseSettingsParams;
  export let isUnifiedIssuerNavFlagEnabled: boolean = false;

  if (enterpriseSettingsParams) {
    currentEnterpriseId.set(enterpriseSettingsParams.id);
    userPermission.set(enterpriseSettingsParams.permission);
  }

  onMount(async () => {
    newStyleStore.set(isUnifiedIssuerNavFlagEnabled);
  });
</script>

<div data-testid="settings-container" style="height: inherit">
  {#if !$newStyleStore}
    <header
      data-testid="settings-header"
      style={!$newStyleStore ? 'margin-bottom: 1rem;' : ''}
    >
      <h1 class="heading">Settings</h1>
      <h2 class="description">Set enterprise specific controls.</h2>
    </header>
  {/if}
  <TabBar />
</div>

<style lang="postcss">
  :global([data-svelte-class='Enterprise/Settings/Settings']) {
    height: 100%;
  }

  header > * + * {
    margin-top: 0.25rem !important;
  }

  .heading {
    color: #101828;
    font-size: 1.875rem; /* 30px */
    font-weight: 500;
    line-height: 1.2666667; /* 38 / 30 */
    margin: 0;
  }

  .description {
    color: #667085;
    font-size: 1rem; /* 16px */
    font-weight: 400;
    line-height: 1.5; /* 24 / 16 */
    margin: 0;
  }
</style>
