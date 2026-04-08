<script lang="ts">
  import {type DrawerProps, drawerTvProps} from '.';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {
    drawerHeaderDefaultSlotsCloseButtonGlyph,
    drawerHeaderDefaultSlotsCloseButtonSize,
    drawerHeaderDefaultSlotsCloseButtonStyle,
  } from 'Catalyst/tokens/output/drawer/drawer-header-default';
  import {Drawer} from 'flowbite-svelte';
  import {createEventDispatcher, onMount, onDestroy} from 'svelte';
  import {sineIn} from 'svelte/easing';

  export let hidden: DrawerProps['hidden'] = true;
  export let outsideClose: DrawerProps['outsideClose'] = false;
  export let placement: DrawerProps['placement'] = 'bottom';
  export let backdrop: DrawerProps['backdrop'] = true;
  export let closeButton: DrawerProps['closeButton'] = true;

  const dispatch = createEventDispatcher();

  $: baseDrawerSlots = drawerTvProps({placement});

  const commonTransitionParamsBase = {duration: 100, easing: sineIn};

  const handleClose = () => {
    dispatch('close');
    hidden = true;
  };

  let isMobileView = false;
  let effectivePlacement: 'bottom' | 'right' | 'left' | 'top';
  let effectiveBackdrop: boolean;
  let effectiveTransitionParams: object;

  $: {
    effectiveBackdrop = backdrop;

    if (placement === 'bottom' || placement === 'bottom-full') {
      effectivePlacement = 'bottom';
      effectiveTransitionParams = {...commonTransitionParamsBase, y: 300};
    } else if (placement === 'right') {
      effectivePlacement = isMobileView ? 'bottom' : 'right';
      effectiveBackdrop = isMobileView ? true : backdrop;
      effectiveTransitionParams = {
        ...commonTransitionParamsBase,
        [isMobileView ? 'y' : 'x']: 300,
      };
    }
  }

  const resizeObserverInstance = new ResizeObserver(() => {
    const newIsMobile = window.innerWidth < 768;
    if (newIsMobile !== isMobileView) {
      isMobileView = newIsMobile;
    }
  });

  onMount(() => {
    resizeObserverInstance.observe(document.body);
  });

  onDestroy(() => {
    resizeObserverInstance.disconnect();
  });
</script>

<div class={baseDrawerSlots.backdrop()} data-testid="drawer-custom-backdrop">
  <Drawer
    activateClickOutside={outsideClose}
    data-testid="drawer-base"
    bind:hidden
    placement={effectivePlacement}
    width=""
    class={baseDrawerSlots.dialog()}
    transitionType="fly"
    transitionParams={effectiveTransitionParams}
    backdrop={effectiveBackdrop}
  >
    <header class={baseDrawerSlots.header()} data-testid="drawer-header">
      <div class="w-full">
        <slot name="header" />
      </div>
      {#if closeButton}
        <IconButton
          icon={drawerHeaderDefaultSlotsCloseButtonGlyph}
          size={drawerHeaderDefaultSlotsCloseButtonSize}
          style={drawerHeaderDefaultSlotsCloseButtonStyle}
          on:click={handleClose}
        />
      {/if}
    </header>
    <div class={baseDrawerSlots.body()} data-testid="drawer-body">
      <slot />
    </div>
  </Drawer>
</div>
