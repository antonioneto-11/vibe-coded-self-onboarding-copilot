<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Switch} from 'Catalyst/components/Switch';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let icon: Icon['name'] = 'grid_view';
  export let label: string;

  let isChecked = false;
</script>

<div
  class="rounded-lg bg-[#F9FAFB] flex flex-col items-start self-stretch focus-visible:outline-none {isChecked
    ? 'outline outline-1 outline-[#ABD6D3]'
    : ''}"
  data-testid="switch-block-container"
  use:accessibilityClick={() => (isChecked = !isChecked)}
>
  <div class="flex items-center gap-2 self-stretch !p-4">
    <Icon class="text-[#667085]" name={icon} size="24dp" density="compact" />

    <p class="flex-1 text-[#1D2939] text-sm font-medium">
      {label}
    </p>

    <Switch
      size="20dp"
      bind:checked={isChecked}
      on:change={() => (isChecked = !isChecked)}
    />
  </div>

  <div
    class="cursor-default w-full"
    class:hidden={!isChecked}
    class:px-4={$$slots.default}
    class:pb-4={$$slots.default}
    data-testid="content-slot"
    on:click|stopPropagation
    on:keydown|stopPropagation
    role="button"
    tabindex="-1"
  >
    <slot />
  </div>
</div>
