<script lang="ts">
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemAvatarImage} from 'Catalyst/components/MenuItemAvatarImage';
  import {MenuDivider} from 'Catalyst/components/MenuDivider';
  import InvestmentMenuItem from './InvestmentMenuItem.svelte';
  import ViewContextsMenuItem from './ViewContextsMenuItem.svelte';
  import SettingsMenuItem from './SettingsMenuItem.svelte';
  import {shortContextsList} from 'Store/userContextsStore';
  import {selectedContext} from 'Store/selectedContextStore';

  const handleClick = context => {
    selectedContext.storeContext(context);
    window.location.href = `${window.location.origin}/v2/home`;
  };
</script>

<Menu style="companyDropdown">
  <ViewContextsMenuItem />
  <InvestmentMenuItem />
  {#each $shortContextsList as context}
    <MenuItemAvatarImage
      avatar={context.logo}
      label={context.name}
      header={context.type}
      on:click={() => handleClick(context)}
    />
  {/each}
  {#if $selectedContext.type === 'Enterprise' || $selectedContext.type === 'Company'}
    <MenuDivider />
    <SettingsMenuItem />
  {/if}
</Menu>
