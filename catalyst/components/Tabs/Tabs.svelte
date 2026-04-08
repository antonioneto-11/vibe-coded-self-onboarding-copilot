<script lang="ts">
  import {Tabs} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {type TabsProps, tabsTvProps} from '.';

  type $$Props = TabsProps;

  $: tabsTvSlots = tabsTvProps();

  $: klass = $$restProps.class;
</script>

<Tabs contentClass="" class={cn(tabsTvSlots.base(), klass)} tabStyle="pill">
  <slot />
</Tabs>
