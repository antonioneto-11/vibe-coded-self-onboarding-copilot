<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type SidebarWrapperProps, sidebarWrapperTvProps} from '.';

  type $$Props = SidebarWrapperProps;

  export let collapse: SidebarWrapperProps['collapse'] = false;

  $: sidebarWrapperTvSlots = sidebarWrapperTvProps();

  $: klass = $$restProps.class;
</script>

<div
  {...$$restProps}
  class={cn(
    sidebarWrapperTvSlots.base(),
    collapse && 'px-[--sidebar-wrapper-variants-collapse-true-base-px]',
    klass
  )}
>
  <slot />
</div>
