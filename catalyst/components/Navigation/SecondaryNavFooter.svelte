<script lang="ts">
  import {onMount} from 'svelte';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {navLinksStore} from 'Store/navLinksStore';

  export let href = '';
  export let label = '';

  onMount(() => {
    if ($navLinksStore) {
      const dealSettingsModalTrigger = document.querySelector(
        '[data-testid="nav-secondary-level-footer"] > a'
      ) as HTMLAnchorElement;

      if (dealSettingsModalTrigger) {
        const url = new URL(dealSettingsModalTrigger.href);

        url.searchParams.set('modal_origin', window.location.pathname);

        dealSettingsModalTrigger.href = url.toString();
      }
    }
  });
</script>

<SidebarItem {href} {label} />
