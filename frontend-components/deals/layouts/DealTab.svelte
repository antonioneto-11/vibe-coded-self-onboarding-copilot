<script lang="ts">
  import disabledTabs from 'Store/DealTabStore';
  import {onMount} from 'svelte';
  export let isActive = false;
  export let isDisabled = false;
  export let path = '';
  export let tabName = '';

  onMount(() => {
    disabledTabs.updateTabState(tabName, isDisabled);
  });
</script>

<a
  data-testid="tab-{tabName}"
  class="nav-item nav-link px-2 py-1"
  class:active={isActive}
  class:disabled={$disabledTabs[tabName]}
  href={path}
>
  <small
    class="text-uppercase font-weight-bold tracking-wider"
    data-testid="tab-name-{tabName}"
  >
    {tabName}
  </small>
</a>
