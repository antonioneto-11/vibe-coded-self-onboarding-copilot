<script lang="ts">
  import {cn} from 'Catalyst/cn';
  import {Icon} from 'Catalyst/components/Icon';
  import {collapsibleSectionTvProps} from './index';

  $: baseCollapsibleSectionTvSlots = collapsibleSectionTvProps();

  export let isOpen = false;

  const toggleIsOpen = () => {
    isOpen = !isOpen;
  };
</script>

<div
  class={cn(baseCollapsibleSectionTvSlots.container())}
  on:click={toggleIsOpen}
  on:keydown|preventDefault={event => {
    if (event.key === 'Enter') {
      toggleIsOpen();
    }
  }}
  tabindex={0}
  role="tab"
  data-testid="collapsible-section"
>
  <div class={cn(baseCollapsibleSectionTvSlots.header())}>
    <div class={cn(baseCollapsibleSectionTvSlots.title())} data-testid="title">
      <slot name="title" />
    </div>
    <div class={cn(baseCollapsibleSectionTvSlots.arrow())}>
      <Icon
        name={isOpen ? 'expand_less' : 'expand_more'}
        size="20dp"
        density="compact"
      />
    </div>
  </div>
  <div class={cn(baseCollapsibleSectionTvSlots.body())}>
    <slot />
  </div>
</div>
