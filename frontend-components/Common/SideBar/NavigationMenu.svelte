<script lang="ts">
  import {onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Sidebar} from 'Catalyst/components/Sidebar';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {getElementById} from 'Utility/document';
  import type {Link} from 'Types/sidebar/types';

  export let links: Link[] = [];

  // IMPORTANT: Please notify the team if you modify the close button's ID in the modal layout, and ensure it's updated here as well.
  export let buttonId = 'modal-close';
  export let defaultPath = '/v2/home';

  const createSidebarItemHref = (href: Link['href']) => {
    const url = new URL(`${window.location.origin}${href}`);
    const searchParams = new URLSearchParams(window.location.search);
    const modalOrigin = searchParams.get('modal_origin') || '/v2/home';

    url.searchParams.set('modal_origin', modalOrigin);

    return url.toString();
  };

  onMount(() => {
    const modalCloseButton = getElementById(buttonId) as HTMLAnchorElement;

    if (modalCloseButton) {
      modalCloseButton.href = window.location.search
        ? new URLSearchParams(window.location.search).get('modal_origin')
        : defaultPath;
    }
  });
</script>

<CatalystApp>
  <Sidebar>
    <SidebarGroup class="[&>div]:hidden">
      {#each links as link}
        {#if link.visible}
          <SidebarItem
            {...link}
            href={createSidebarItemHref(link.href)}
            selected={window.location.pathname
              .split('?')[0]
              .includes(link.href.split('?')[0])}
          />
        {/if}
      {/each}
    </SidebarGroup>
  </Sidebar>
</CatalystApp>

<style lang="postcss">
  :global(.modal-body.unified-nav-modal-body) {
    padding-left: 0;
  }
</style>
