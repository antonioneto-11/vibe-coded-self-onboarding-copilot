<script lang="ts">
  import {onMount} from 'svelte';
  import {Avatar} from 'Catalyst/components/Avatar';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {getHeaderNavLinks} from 'Utility/newIssuerNavigation/navigationLinks';
  import {currentUser} from 'Store/currentUserStore';
  import {toggleNavigationBeta} from 'Utility/toggleNavigationBeta';
  import {dispatchWindowEvent} from 'Utility/windowEventDispatcher';
  import {
    COMPONENT_LOADED_EVENT,
    HEADER_COMPONENT,
  } from 'Utility/navLayoutConstants';

  onMount(async () => {
    if (!$currentUser) {
      await currentUser.fetch();
    }

    dispatchWindowEvent(COMPONENT_LOADED_EVENT, HEADER_COMPONENT);
  });

  const logout = () => {
    localStorage.removeItem('accessToken');

    window.location.href = `${window.location.origin}/logout`;
  };
</script>

<CatalystApp>
  {#if $currentUser?.id}
    <div class="flex items-center justify-end" data-name="navigation-header">
      <button data-testid="menu-button">
        <Avatar rounded src={$currentUser?.avatarUrl} />
      </button>
      <Menu style="default">
        {#each getHeaderNavLinks() as link}
          <MenuItemDefault
            label={link.name}
            leadingIcon={link.icon}
            trailingIcon={link.subMenu ? 'chevron_right' : ''}
            href={link.href}
          />
          {#if link.subMenu}
            <Menu placement="right-start" style="default">
              {#each link.subMenu as subLink}
                <MenuItemDefault
                  label={subLink.name}
                  on:click={() => window.open(subLink.href, '_blank')}
                />
              {/each}
            </Menu>
          {/if}
        {/each}
        <MenuItemDefault
          label="Switch to Legacy UI"
          leadingIcon="sync_alt"
          on:click={() => toggleNavigationBeta($currentUser.id)}
        />
        <MenuItemDefault
          label="Logout"
          leadingIcon="move_item"
          on:click={logout}
        />
      </Menu>
    </div>
  {/if}
</CatalystApp>
