<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type SidebarProps, sidebarTvProps} from '.';
  import SidebarWrapper from '../SidebarWrapper/SidebarWrapper.svelte';

  type $$Props = SidebarProps;

  export let collapse: SidebarProps['collapse'] = false;
  export let style: SidebarProps['style'] =
    sidebarTvProps.defaultVariants.style;

  $: sidebarTvSlots = sidebarTvProps({style});

  $: klass = $$restProps.class;
</script>

<div {...$$restProps} class={cn(sidebarTvSlots.base(), klass)}>
  <SidebarWrapper {collapse}>
    <slot />
  </SidebarWrapper>
</div>
