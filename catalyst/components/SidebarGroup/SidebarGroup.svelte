<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type SidebarGroupProps, sidebarGroupTvProps} from '.';
  import {SidebarGroupTitle} from 'Catalyst/components/SidebarGroupTitle';

  type $$Props = SidebarGroupProps;

  export let collapse: SidebarGroupProps['collapse'] = false;
  export let label: SidebarGroupProps['label'] = undefined;

  $: sidebarGroupTvSlots = sidebarGroupTvProps();

  $: klass = $$restProps.class;
</script>

<div {...$$restProps} class={cn(sidebarGroupTvSlots.base(), klass)}>
  <SidebarGroupTitle {collapse} {label} />
  <slot />
</div>
