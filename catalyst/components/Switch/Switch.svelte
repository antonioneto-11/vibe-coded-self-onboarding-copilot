<script lang="ts">
  import {Toggle} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {switchTvProps} from '.';

  export let name: string = '';
  export let checked = false;
  export let disabled = switchTvProps.defaultVariants.disabled;
  export let size = switchTvProps.defaultVariants.size;

  const klass = $$restProps.class;
  const switchTvSlots = switchTvProps({size, disabled});
</script>

<div class={cn(switchTvSlots.base(), klass)} data-testid="switch-container">
  <Toggle
    {...$$restProps}
    bind:checked
    bind:disabled
    size="custom"
    customSize={cn(switchTvSlots.base())}
    data-testid={name ? `switch-input-${name}` : 'switch-input'}
    on:change
  />
</div>
