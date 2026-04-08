<script>
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemAction} from 'Catalyst/components/MenuItemAction';
  import {selectedContext} from 'Store/selectedContextStore';
  import {wholeContext} from 'Store/userContextsStore';
  import {originURL} from 'Utility/fetchAuth';

  const dealSetupURL = new URL('/deals/setups/new', originURL).href;
  const contactURL = new URL(
    `/companies/${$wholeContext?.default?.id}/contacts/new`,
    originURL
  ).href;

  const menuItems = [
    {
      label: 'New deal',
      leadingIcon: 'handshake',
      href: dealSetupURL,
    },
    {
      label: 'New contact',
      leadingIcon: 'account_circle',
      show: !!$wholeContext?.default?.flags?.taAutomationsCapTableEnabled,
      href: contactURL,
    },
    {
      label: 'New company',
      leadingIcon: 'home_work',
      show: $selectedContext.type === 'Enterprise',
    },
  ];
</script>

<Menu style="actionDropdown" slot="actionButtonMenu">
  {#each menuItems as item}
    {#if item.show !== false}
      <MenuItemAction {...item} on:click={item.action} />
    {/if}
  {/each}
</Menu>
