<script lang="ts">
  import {Dropdown} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import Chevron from './icons/Chevron.svelte';

  type Option = {
    title: string;
    description: string;
    value: number | string;
  };

  export let label = '';
  export let value: Option['value'] = '';
  export let placeholder = 'Select one';
  export let options: Option[];
  export let additionalOptions: Option[] = [];
  export let id: string = '';
  export let disabled: boolean = false;

  let open = false;
  let selectedOption: Option = value
    ? [...options, ...additionalOptions].find(option => {
        return option.value === value;
      })
    : ({} as Option);
  let showAdditionalOptions = false;

  $: if (!open) {
    showAdditionalOptions = false;
  }

  const handleSelect = (newOption: Option) => {
    open = false;
    selectedOption = newOption;
    value = newOption.value;
  };

  const showMoreOptions = () => {
    showAdditionalOptions = true;
    return false;
  };

  $: optionTitle = selectedOption?.title || placeholder;
</script>

<div class="flex items-center">
  {#if label}
    <span
      class="text-sm text-[var(--palettes-neutral-900,_#344054)] font-medium shrink-0 !mr-4 w-2/5"
      data-testid="select-label"
    >
      {label}
    </span>
  {/if}
  <div class="relative flex-1 min-w-0">
    <button
      class="py-2.5 px-[0.875rem] h-10 text-left items-center w-full text-sm font-medium flex justify-between rounded bg-[var(--palettes-neutral-0,_#FFFFFF)] shadow-xs text-[var(--palettes-neutral-500,_#667085)] !border border-[var(--palettes-neutral-100,_#D0D5DD)] hover:!bg-[var(--palettes-neutral-0,_#FFFFFF)] focus:!bg-[var(--palettes-neutral-0,_#FFFFFF)] {disabled
        ? 'opacity-50 cursor-not-allowed'
        : ''}"
      data-testid="{id}-select-trigger"
    >
      <span class="truncate min-w-0 flex-1">{optionTitle}</span>
      <Chevron class={cn(!open && 'rotate-180', 'flex-shrink-0 ml-2')} />
    </button>
  </div>
  {#if !disabled}
    <Dropdown
      containerClass="overflow-hidden rounded-xl z-50"
      classContainer="*:bg-[var(--palettes-neutral-0,_#FFFFFF)]"
      activeClass="*:bg-[var(--palettes-neutral-0,_#FFFFFF)]"
      classActive="*:bg-[var(--palettes-neutral-0,_#FFFFFF)]"
      class="overflow-hidden styled-scrollbar !overflow-y-auto max-h-60 divide-y divider-[var(--palettes-neutral-100,_#EAECF0)] rounded-xl p-0 shadow-md *:bg-[var(--palettes-neutral-0,_#FFFFFF)] !border border-[var(--palettes-neutral-100,_#EAECF0)] w-[25.5rem]"
      placement="bottom-start"
      bind:open
    >
      {#each options as option}
        <!-- calling on mousedown with an empty handler that prevents default and stops propagation to prevent the dropdown from closing -->
        <li
          class="!px-4 !py-3 cursor-pointer space-y-1 hover:bg-[var(--palettes-neutral-25,_#F9FAFB)]"
          on:mousedown|preventDefault|stopPropagation={() => {}}
          use:accessibilityClick={() => {
            handleSelect(option);
          }}
        >
          <div
            class="text-sm text-[var(--palettes-neutral-700,_#1D2939)] font-medium"
          >
            {option.title}
          </div>
          <div class="text-[var(--palettes-neutral-500,_#667085)] text-xs">
            {option.description}
          </div>
        </li>
      {/each}
      {#if additionalOptions.length}
        {#if showAdditionalOptions}
          {#each additionalOptions as option}
            <li
              class="!px-4 !py-3 cursor-pointer space-y-1 hover:bg-[var(--palettes-neutral-25,_#F9FAFB)]"
              on:mousedown|preventDefault|stopPropagation={() => {}}
              use:accessibilityClick={() => {
                handleSelect(option);
              }}
            >
              <div
                class="text-sm text-[var(--palettes-neutral-700,_#1D2939)] font-medium"
              >
                {option.title}
              </div>
              <div class="text-[var(--palettes-neutral-500,_#667085)] text-xs">
                {option.description}
              </div>
            </li>
          {/each}
        {:else}
          <!-- svelte-ignore a11y-click-events-have-key-events -->
          <!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
          <li
            class="!px-4 !py-3 cursor-pointer space-y-1 hover:bg-[var(--palettes-neutral-25,_#F9FAFB)]"
            on:mousedown|preventDefault|stopPropagation={() => {}}
            use:accessibilityClick={showMoreOptions}
          >
            <div
              class="text-sm space-x-3 flex items-center text-[var(--palettes-neutral-700,_#667085)] font-medium"
            >
              <span>Show additional options</span>
              <Chevron class="rotate-180" />
            </div>
          </li>
        {/if}
      {/if}
    </Dropdown>
  {/if}
</div>
