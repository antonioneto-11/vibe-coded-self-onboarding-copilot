<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {slide} from 'svelte/transition';
  import {Icon} from 'Catalyst/components/Icon';
  import {Switch} from 'Catalyst/components/Switch';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import Popover from 'Catalyst/components/Popover/Popover.svelte';
  import {groupedIncentiveTiers} from 'Store/incentiveTierStore';

  export let icon: Icon['name'] = 'grid_view';
  export let label: string;
  export let checked = false;

  const dispatch = createEventDispatcher<{change: {checked: boolean}}>();

  $: disabled = $groupedIncentiveTiers.some(([, tiers]) =>
    tiers.some(tier => tier.id)
  );

  const handleSwitchChange = (event?: Event) => {
    event?.preventDefault();
    event?.stopPropagation();

    if (disabled) return;

    checked = !checked;
    dispatch('change', {checked});
  };
</script>

<div
  class="flex flex-col justify-center items-start self-stretch rounded-2xl bg-[#ECF1FB] focus-visible:outline-none"
  data-testid="switch-banner-container"
  use:accessibilityClick={handleSwitchChange}
>
  <div
    class="flex justify-between items-center self-stretch gap-2 !py-4 !px-5 w-full"
  >
    <Icon class="text-[#4C74C9]" name={icon} size="24dp" density="compact" />

    <p class="flex-1 text-[#4C74C9] text-base font-medium">
      {label}
    </p>

    <Switch
      size="20dp"
      bind:checked
      on:change={handleSwitchChange}
      {disabled}
    />

    {#if disabled}
      <Popover
        class="absolute top-full w-[370px] px-[1rem] py-[0.75rem] border !border-[#E7EAEF] left-0 mt-1 z-10 !shadow-2xl bg-white"
      >
        <p
          class="text-gray-700 font-inter text-[0.875rem] font-normal leading-[1.25rem]"
          data-testid="free-shares-popover-content"
        >
          Free shares can't be switched on/off once you have added incentives.
          In order to make any adjustments, please remove all the incentives.
        </p>
      </Popover>
    {/if}
  </div>

  {#if checked}
    <div
      class="cursor-default w-full"
      data-testid="content-slot"
      on:click|stopPropagation
      on:keydown|stopPropagation
      role="button"
      tabindex="-1"
      transition:slide
    >
      <div class="!pb-5 !px-5">
        <slot />
      </div>
    </div>
  {/if}
</div>
