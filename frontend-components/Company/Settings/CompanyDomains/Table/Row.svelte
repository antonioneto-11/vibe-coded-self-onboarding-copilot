<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';

  export let domainId: string = null;
  export let domain: string;
  export let isDNSConnected: boolean;
  export let isSSLEnabled: boolean;
  export let showActions: boolean = false;
  export let handleDelete: () => void = () => {};
  export let handleView: () => void = () => {};
</script>

<tr>
  <td class="domain-table-cell" data-testid="domain-cell">
    {domain}
  </td>
  <td data-testid="dns-status-cell">
    <Badge
      semantic={isDNSConnected ? 'success' : 'error'}
      label={isDNSConnected ? 'Connected' : 'Not connected'}
    />
  </td>
  <td data-testid="ssl-status-cell">
    <Badge
      semantic={isSSLEnabled ? 'success' : 'error'}
      label={isSSLEnabled ? 'Enabled' : 'Not enabled'}
    />
  </td>
  {#if showActions}
    <td data-testid="actions-cell">
      <IconButton
        data-testid="configured-domain-actions-{domainId}"
        icon="more_vert"
        size="sm"
      />
      <Menu style="default">
        <MenuItemDefault
          label="View DNS records"
          leadingIcon="assignment"
          on:click={handleView}
        />
        <MenuItemDefault
          label="Delete"
          leadingIcon="delete"
          on:click={handleDelete}
        />
      </Menu>
    </td>
  {/if}
</tr>

<style lang="postcss">
  .domain-table-cell {
    width: 66%;
  }
</style>
