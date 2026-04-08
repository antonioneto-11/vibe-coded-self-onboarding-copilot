<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {type SidebarGroupTitleProps, sidebarGroupTitleTvProps} from '.';

  type $$Props = SidebarGroupTitleProps;

  export let collapse: SidebarGroupTitleProps['collapse'] = false;
  export let label: SidebarGroupTitleProps['label'] = '';

  $: sidebarGroupTitleTvSlots = sidebarGroupTitleTvProps({collapse});

  $: klass = $$restProps.class;
</script>

<div {...$$restProps} class={cn(sidebarGroupTitleTvSlots.base(), klass)}>
  <span class={sidebarGroupTitleTvSlots.label()}>
    <span>{label}</span>
  </span>
</div>
