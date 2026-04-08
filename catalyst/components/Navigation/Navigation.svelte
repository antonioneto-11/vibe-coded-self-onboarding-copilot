<script lang="ts">
  import {afterUpdate, createEventDispatcher} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {LaunchChecklist} from 'Catalyst/components/LaunchChecklist';
  import {NavActionButton} from 'Catalyst/components/NavActionButton';
  import {NavBrand} from 'Catalyst/components/NavBrand';
  import {NavCollapseButton} from 'Catalyst/components/NavCollapseButton';
  import {NavCompanySelector} from 'Catalyst/components/NavCompanySelector';
  import {NavPrimaryLevel} from 'Catalyst/components/NavPrimaryLevel';
  import {NavSecondaryLevel} from 'Catalyst/components/NavSecondaryLevel';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {Sidebar} from 'Catalyst/components/Sidebar';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import LaunchDealModal from 'Components/Common/SideNavigationMenu/LaunchDeal/Modal.svelte';
  import {
    type NavigationProps,
    type PrimaryNavOption,
    type SecondaryNavOption,
  } from '.';

  import {isLaunchDealModalOpen} from 'Components/Common/SideNavigationMenu/LaunchDeal/launchDealStore';
  import {getDealIdFromUrl as dealId} from 'Utility/url';
  import SecondaryNavFooter from './SecondaryNavFooter.svelte';

  const dispatchEvent = createEventDispatcher();

  export let groups: NavigationProps['groups'] = [];
  export let selectedContext: NavigationProps['selectedContext'] = {};
  export let hasContexts: NavigationProps['hasContexts'] = false;
  export let isPrimaryNavCollapsed = false;
  export let selectedPrimaryNavOption: PrimaryNavOption =
    {} as PrimaryNavOption;
  export let selectedSecondaryNavOption: SecondaryNavOption =
    {} as SecondaryNavOption;
  export let isSvelteKitContext: NavigationProps['isSvelteKitContext'] = false;
  export let pathname: NavigationProps['pathname'] = undefined;

  let isSecondaryNavCollapsed = false;

  $: selectedSection = '';

  afterUpdate(() => {
    selectActiveLaunchChecklistSection();
  });

  const selectActiveLaunchChecklistSection = () => {
    const pathname = window.location.pathname;

    if (
      selectedPrimaryNavOption &&
      'launchChecklistProgress' in selectedPrimaryNavOption
    ) {
      selectedSection = selectedPrimaryNavOption.launchChecklistProgress.find(
        section => pathname.includes(section.name)
      )?.name;
    }
  };

  const onLaunchChecklistChange = (event: CustomEvent): void => {
    dispatchEvent('launchChecklistChange', {section: event.detail.section});
  };

  const handleFinish = () => {
    isLaunchDealModalOpen.set(true);
  };

  const preventUpdatesOnNavChange = (option: PrimaryNavOption) => {
    if ('href' in option) {
      if (!isSvelteKitContext) {
        return true;
      }

      if (isSvelteKitContext && !option.href.includes('/v2')) {
        return true;
      }
    }

    return false;
  };

  const handlePrimaryNavOptionClick = (option: PrimaryNavOption) => {
    if (preventUpdatesOnNavChange(option)) {
      return;
    }

    isPrimaryNavCollapsed =
      'groups' in option || 'launchChecklistProgress' in option;
    selectedPrimaryNavOption = option;

    dispatchEvent('optionselect', {
      ...option,
      isFromSecondaryNav: false,
    });
  };

  $: hasGroups =
    selectedPrimaryNavOption && 'groups' in selectedPrimaryNavOption;
  $: hasLaunchChecklistProgress =
    selectedPrimaryNavOption &&
    'launchChecklistProgress' in selectedPrimaryNavOption;
  $: hasSecondaryNav = hasGroups || hasLaunchChecklistProgress;
  $: if (!hasSecondaryNav) {
    isPrimaryNavCollapsed = false;
  } else {
    isPrimaryNavCollapsed = true;
  }
</script>

<nav
  class="relative flex h-full w-fit"
  data-name="navigation"
  data-testid="navigation"
>
  <NavCollapseButton
    class={cn(
      'absolute top-[7.625rem] ',
      isPrimaryNavCollapsed && isSecondaryNavCollapsed
        ? 'left-[3.75rem] -translate-x-1/2'
        : 'right-0 translate-x-1/2'
    )}
    collapse={hasSecondaryNav ? isSecondaryNavCollapsed : isPrimaryNavCollapsed}
    on:click={() => {
      if (hasSecondaryNav) {
        isSecondaryNavCollapsed = !isSecondaryNavCollapsed;
      } else {
        isPrimaryNavCollapsed = !isPrimaryNavCollapsed;
      }
    }}
  />
  <NavPrimaryLevel
    class={cn(
      isPrimaryNavCollapsed &&
        hasSecondaryNav &&
        'bg-[--nav-primary-level-variants-secondary-level-true-base-surface-default]'
    )}
    collapse={isPrimaryNavCollapsed}
  >
    <svelte:fragment slot="header">
      <NavBrand collapse={isPrimaryNavCollapsed} />
      <NavActionButton collapse={isPrimaryNavCollapsed}>
        <slot name="actionButtonMenu" />
      </NavActionButton>
    </svelte:fragment>
    <Sidebar collapse={isPrimaryNavCollapsed}>
      {#each groups as group}
        <SidebarGroup collapse={isPrimaryNavCollapsed} label={group.label}>
          {#each group.options as option}
            {#if !option.hidden}
              <SidebarItem
                collapse={isPrimaryNavCollapsed}
                href={'href' in option ? option.href : undefined}
                icon={option.icon}
                label={option.label}
                selected={selectedPrimaryNavOption?.label === option.label ||
                  ('href' in option &&
                    (pathname || window.location.pathname).includes(
                      option.href
                    ))}
                style="darker"
                on:click={() => handlePrimaryNavOptionClick(option)}
              />
              {#if isPrimaryNavCollapsed}
                <Tooltip label={option.label} placement="right" class="z-10" />
              {/if}
            {/if}
          {/each}
        </SidebarGroup>
      {/each}
    </Sidebar>
    <NavCompanySelector
      slot="footer"
      collapse={isPrimaryNavCollapsed}
      {selectedContext}
      type={hasContexts ? 'dropdown' : 'button'}
    >
      <slot name="contextSelectorMenu" />
    </NavCompanySelector>
  </NavPrimaryLevel>
  {#if selectedPrimaryNavOption && ('groups' in selectedPrimaryNavOption || 'launchChecklistProgress' in selectedPrimaryNavOption)}
    <NavSecondaryLevel>
      <svelte:fragment slot="header">
        <slot name="secondaryNavHeader" />
      </svelte:fragment>
      {#if !isSecondaryNavCollapsed}
        {#if 'groups' in selectedPrimaryNavOption}
          <Sidebar>
            {#each selectedPrimaryNavOption.groups as group}
              <SidebarGroup label={group.label}>
                {#each group.options as option}
                  <SidebarItem
                    href={option.href}
                    trailingIcon={option.trailingIcon}
                    label={option.label}
                    selected={selectedSecondaryNavOption?.label ===
                      option.label}
                    style="darker"
                    on:click={() => {
                      selectedSecondaryNavOption = option;

                      dispatchEvent('optionselect', {
                        ...option,
                        isFromSecondaryNav: true,
                      });
                    }}
                  />
                {/each}
              </SidebarGroup>
            {/each}
          </Sidebar>
        {:else if 'launchChecklistProgress' in selectedPrimaryNavOption}
          <LaunchChecklist
            progress={selectedPrimaryNavOption.launchChecklistProgress}
            {selectedSection}
            on:sectionChange={onLaunchChecklistChange}
            on:finish={handleFinish}
            enableSectionFromStore
          />
        {/if}
      {/if}
      <svelte:fragment slot="footer">
        {#if selectedPrimaryNavOption.footer && !isSecondaryNavCollapsed}
          <SecondaryNavFooter
            href={selectedPrimaryNavOption.footer.href}
            label={selectedPrimaryNavOption.footer.label}
          />
        {/if}
      </svelte:fragment>
    </NavSecondaryLevel>
  {/if}

  {#if $isLaunchDealModalOpen}
    <LaunchDealModal
      bind:isModalOpen={$isLaunchDealModalOpen}
      dealId={Number(dealId())}
    />
  {/if}
</nav>
