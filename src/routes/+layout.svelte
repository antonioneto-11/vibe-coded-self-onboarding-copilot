<script lang="ts">
  import {page} from '$app/stores';
  import {hubAnimationPlayed} from './onboarding/prototypeStore';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {NavBrand} from 'Catalyst/components/NavBrand';
  import {NavCollapseButton} from 'Catalyst/components/NavCollapseButton';
  import {NavPrimaryLevel} from 'Catalyst/components/NavPrimaryLevel';
  import {NavCompanySelector} from 'Catalyst/components/NavCompanySelector';
  import {Sidebar} from 'Catalyst/components/Sidebar';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {Avatar} from 'Catalyst/components/Avatar';
  import '@fontsource/inter';
  import 'material-symbols';
  import '../app.css';

  let isPrimaryNavCollapsed = false;

  $: pathname = $page.url.pathname;

  // PROTOTYPE ONLY — swap company name for re-raise screens
  $: selectedContext = {
    name: pathname.startsWith('/onboarding/re-raise') ? 'Volta Energy' : 'Acme Corp',
    type: 'Company',
    logo: '',
  };

  $: isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/');

  // PROTOTYPE ONLY — nav hidden during the intake flow (first group); reappears at Launchpad
  const intakePaths = [
    '/onboarding/new-customer/welcome',
    '/onboarding/new-customer/2',
    '/onboarding/new-customer/3',
    '/onboarding/new-customer/4',
    '/onboarding/new-customer/5',
  ];
  $: isHub = pathname === '/onboarding/new-customer/hub';
  $: isIntake = intakePaths.some((p) => pathname.startsWith(p));
  $: hideNav = isIntake || isHub;   // top bar + header
  $: hideSidebar = isIntake;        // sidebar only — hub gets sidebar with animation

  // PROTOTYPE ONLY — animate sidebar in on hub after the thank-you header collapses
  // Uses a local variable (not a store) so it persists across navigations without
  // triggering reactive loops with the hub page's own animation state.
  let hubNavVisible = false;
  let hubNavAnimationDone = false;
  let hubNavTimer: ReturnType<typeof setTimeout> | null = null;
  $: if (isHub) {
    if (hubNavAnimationDone) {
      hubNavVisible = true;
    } else {
      hubNavVisible = false;
      if (hubNavTimer) clearTimeout(hubNavTimer);
      hubNavTimer = setTimeout(() => {
        hubNavVisible = true;
        hubNavAnimationDone = true;
      }, 5000);
    }
  } else {
    if (hubNavTimer) { clearTimeout(hubNavTimer); hubNavTimer = null; }
    if (!hubNavAnimationDone) hubNavVisible = false;
  }
</script>

<CatalystApp>
  <div class="flex h-screen overflow-hidden bg-gray-50">
    <!-- Sidebar navigation -->
    {#if !hideSidebar}
    <div class="overflow-hidden transition-all duration-1000 ease-out {isHub ? (hubNavVisible ? 'max-w-xs' : 'max-w-0') : 'max-w-none'}">
    <nav
      class="relative flex h-full w-fit flex-shrink-0"
      data-name="navigation"
    >
      <NavCollapseButton
        class="absolute top-[7.625rem] right-0 translate-x-1/2 z-10"
        collapse={isPrimaryNavCollapsed}
        on:click={() => (isPrimaryNavCollapsed = !isPrimaryNavCollapsed)}
      />
      <NavPrimaryLevel collapse={isPrimaryNavCollapsed}>
        <svelte:fragment slot="header">
          <NavBrand collapse={isPrimaryNavCollapsed} />
        </svelte:fragment>

        <Sidebar collapse={isPrimaryNavCollapsed}>
          <SidebarGroup collapse={isPrimaryNavCollapsed} label="">
            <SidebarItem
              collapse={isPrimaryNavCollapsed}
              href="/onboarding/new-customer/hub"
              icon="task_alt"
              label="Onboarding"
              selected={isActive('/onboarding')}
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
    </div>
    {/if}

    <!-- Main content -->
    <div class="flex flex-1 flex-col overflow-hidden">
      {#if !hideNav}
      <header class="flex flex-shrink-0 items-center justify-end border-b border-gray-200 bg-white px-6 py-3">
        <button class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
          <Avatar rounded src="" />
          <span class="font-medium">Richard Strauss</span>
          <span class="material-symbols-outlined text-base text-gray-400">expand_more</span>
        </button>
      </header>
      {/if}

      <!-- overflow-hidden so each page controls its own scroll -->
      <main class="flex-1 overflow-hidden">
        <slot />
      </main>
    </div>
  </div>
</CatalystApp>
