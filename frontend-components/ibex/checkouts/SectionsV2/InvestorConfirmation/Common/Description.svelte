<script lang="ts">
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Tooltip from 'Catalyst/components/Tooltip/Tooltip.svelte';
  import isMobile from 'is-mobile';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let description: string = '';
  export let name: string = '';
  export let tooltipText: string = '';
  export let drawerHeader: string = '';

  let trigger;
  let drawerHidden: boolean = true;

  const openDrawer = () => {
    if (isMobile()) {
      drawerHidden = !drawerHidden;
    }
  };

  const handleDrawerClose = () => {
    drawerHidden = true;
  };
</script>

<div
  class="font-inter font-normal text-base leading-7 tracking-normal text-[--palettes-neutral-600] align-middle"
  data-testid={`${name}-component`}
>
  {description}

  <span use:accessibilityClick={openDrawer}>
    <Icon
      name="info"
      density="default"
      bind:this={trigger}
      class="align-middle mb-1 cursor-pointer"
      tabindex="0"
    />
  </span>
  {#if isMobile()}
    <Drawer
      bind:hidden={drawerHidden}
      placement="bottom-full"
      outsideClose={true}
      on:close={handleDrawerClose}
    >
      <p
        slot="header"
        class="text-base text-[--palettes-slate-blue-575] font-semibold leading-6"
      >
        {drawerHeader}
      </p>

      <div
        class="p-4 text-[--palettes-neutral-800] font-inter font-medium text-lg leading-7"
        data-testid={`${name}-drawer-content-wrapper`}
      >
        <slot name="tooltip-content">
          <p>
            {tooltipText}
          </p>
        </slot>
      </div>
    </Drawer>
  {:else}
    <Tooltip
      class="inline-block relative max-w-[20rem]"
      trigger="click"
      triggeredBy={trigger}
      data-testid={`${name}-tooltip-component`}
    >
      <slot name="tooltip-content">
        <p data-testid={`${name}-tooltip-content`}>
          {tooltipText}
        </p>
      </slot>
    </Tooltip>
  {/if}
</div>
