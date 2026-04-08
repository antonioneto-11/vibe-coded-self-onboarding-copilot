<script lang="ts">
  import {TabItem} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {Badge} from 'Catalyst/components/Badge';
  import {type TabItemProps, tabItemTvProps} from '.';

  type $$Props = TabItemProps;

  export let badge: TabItemProps['badge'] = '';
  export let selected: TabItemProps['selected'] = false;
  export let title: TabItemProps['title'] = 'Title';
  export let disabled: TabItemProps['disabled'] = false;

  $: tabItemTvSlots = tabItemTvProps();

  $: klass = $$restProps.class;

  const activeClasses = 'bg-[#fff] shadow-sm'; // #fff is white; tailwind has conflicts with our legacy css
  const inactiveClasses = 'bg-transparent';
</script>

<TabItem
  {activeClasses}
  {inactiveClasses}
  class={cn(tabItemTvSlots.base(), klass)}
  open={selected}
  data-testid={title}
  on:change
  on:click
  on:keydown
  on:keyup
  on:mouseenter
  on:mouseleave
  on:touchcancel
  on:touchend
  on:touchstart
  {disabled}
>
  <span slot="title">
    <span class={cn(tabItemTvSlots.title())}>{title}</span>
    {#if !!badge}
      <Badge class="rounded-full" label={badge} semantic="neutral" size="xs" />
    {/if}
  </span>
  <slot />
</TabItem>
