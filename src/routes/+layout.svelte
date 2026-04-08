<script lang="ts">
  import {page} from '$app/stores';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {NavBrand} from 'Catalyst/components/NavBrand';
  import {NavCollapseButton} from 'Catalyst/components/NavCollapseButton';
  import {NavPrimaryLevel} from 'Catalyst/components/NavPrimaryLevel';
  import {NavCompanySelector} from 'Catalyst/components/NavCompanySelector';
  import {NavActionButton} from 'Catalyst/components/NavActionButton';
  import {Sidebar} from 'Catalyst/components/Sidebar';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {Avatar} from 'Catalyst/components/Avatar';
  import '@fontsource/inter';
  import 'material-symbols';
  import '../app.css';

  let isPrimaryNavCollapsed = false;
  let engageOpen = false;

  $: pathname = $page.url.pathname;

  // PROTOTYPE ONLY — swap company name for re-raise screens
  $: selectedContext = {
    name: pathname.startsWith('/onboarding/re-raise') ? 'Volta Energy' : 'Acme Corp',
    type: 'Company',
    logo: '',
  };

  $: isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');
</script>

<CatalystApp>
  <div class="flex h-screen overflow-hidden bg-gray-50">
    <!-- Sidebar navigation -->
    <nav class="relative flex h-full w-fit flex-shrink-0" data-name="navigation">
      <NavCollapseButton
        class="absolute top-[7.625rem] right-0 translate-x-1/2 z-10"
        collapse={isPrimaryNavCollapsed}
        on:click={() => (isPrimaryNavCollapsed = !isPrimaryNavCollapsed)}
      />
      <NavPrimaryLevel collapse={isPrimaryNavCollapsed}>
        <svelte:fragment slot="header">
          <NavBrand collapse={isPrimaryNavCollapsed} />
          <NavActionButton collapse={isPrimaryNavCollapsed} label="New deal" />
        </svelte:fragment>

        <Sidebar collapse={isPrimaryNavCollapsed}>
          <SidebarGroup collapse={isPrimaryNavCollapsed} label="">
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/home"
              icon="home"
              label="Home"
              selected={isActive('/home')}
              style="darker"
            />
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/deals"
              icon="handshake"
              label="Deals"
              selected={isActive('/deals')}
              style="darker"
            />
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/onboarding"
              icon="task_alt"
              label="Onboarding"
              selected={isActive('/onboarding')}
              style="darker"
            />
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/contacts"
              icon="crowdsource"
              label="Contacts"
              selected={isActive('/contacts')}
              style="darker"
            />
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/cap-table"
              icon="communities"
              label="Cap Table"
              selected={isActive('/cap-table')}
              style="darker"
            />
            <!-- Engage — collapsible section -->
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              icon="matter"
              label="Engage"
              trailingIcon={engageOpen ? 'expand_less' : 'expand_more'}
              selected={isActive('/engage')}
              style="darker"
              on:click={() => (engageOpen = !engageOpen)}
            />
            {#if engageOpen && !isPrimaryNavCollapsed}
              <div class="pl-3">
                <SidebarItem
                  collapse={false}
                  href="/engage/updates"
                  icon=""
                  label="Updates"
                  selected={isActive('/engage/updates')}
                  style="darker"
                />
                <SidebarItem
                  collapse={false}
                  href="/engage/investor-documents"
                  icon=""
                  label="Investor documents"
                  selected={isActive('/engage/investor-documents')}
                  style="darker"
                />
                <SidebarItem
                  collapse={false}
                  href="/engage/faqs"
                  icon=""
                  label="FAQs"
                  selected={isActive('/engage/faqs')}
                  style="darker"
                />
              </div>
            {/if}
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/dividends"
              icon="payments"
              label="Dividends"
              selected={isActive('/dividends')}
              style="darker"
            />
          </SidebarGroup>

          <SidebarGroup collapse={isPrimaryNavCollapsed} label="Dev">
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/test"
              icon="labs"
              label="Component test"
              selected={isActive('/test')}
              style="darker"
            />
          </SidebarGroup>
        </Sidebar>

        <NavCompanySelector
          slot="footer"
          collapse={isPrimaryNavCollapsed}
          {selectedContext}
          type="button"
        />
      </NavPrimaryLevel>
    </nav>

    <!-- Main content -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <header class="flex flex-shrink-0 items-center justify-end border-b border-gray-200 bg-white px-6 py-3">
        <button class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
          <Avatar rounded src="" />
          <span class="font-medium">Richard Strauss</span>
          <span class="material-symbols-outlined text-base text-gray-400">expand_more</span>
        </button>
      </header>

      <!-- overflow-hidden so each page controls its own scroll -->
      <main class="flex-1 overflow-hidden">
        <slot />
      </main>
    </div>
  </div>
</CatalystApp>
