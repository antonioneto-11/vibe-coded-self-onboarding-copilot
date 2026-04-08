<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Icon} from 'Catalyst/components/Icon';
  import {Checkbox} from 'Catalyst/components/Checkbox';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let checked = false;
  export let disabled = false;

  export let icon: Icon['name'] = 'grid_view';
  export let title: string;
  export let body: string;

  let checkboxId: string;

  const dispatch = createEventDispatcher<{change: {checked: boolean}}>();

  const handleOnClick = (event?: Event) => {
    // Keep the default behavior for the checkbox, but prevent it for other elements
    if (!(event?.target instanceof HTMLInputElement)) {
      event?.preventDefault();
    }

    // Prevent the event from bubbling up to the parent component
    // This is useful for the checkbox to avoid triggering the parent div's event
    event?.stopPropagation();

    if (disabled) return;

    checked = !checked;
    dispatch('change', {checked});
  };
</script>

<div
  class="rounded-2xl p-6 flex items-center gap-6 border justify-center self-stretch focus-visible:outline-none bg-white"
  class:border-[#58ADA6]={checked}
  class:border-[#EAECF0]={!checked}
  class:opacity-50={disabled}
  class:cursor-default={disabled}
  use:accessibilityClick={handleOnClick}
>
  <div class="flex items-center gap-1 !p-2 text-[#D0D5DD]">
    <Icon name={icon} size="24dp" density="default" />
  </div>

  <div class="flex flex-col gap-1 flex-1">
    <label
      for={checkboxId}
      class="font-inter text-base font-medium leading-6 text-left focus-visible:outline-none"
      class:text-[#257A73]={checked}
      class:text-[#344054]={!checked}
      class:cursor-pointer={!disabled}
    >
      {title}
    </label>

    <p
      class="font-inter text-sm font-normal leading-5 text-left [underline-position:from-font] [text-decoration-skip-ink:none] text-[#667085]"
    >
      {body}
    </p>
  </div>

  <Checkbox
    class="mb-0"
    bind:id={checkboxId}
    bind:checked
    bind:disabled
    on:click={handleOnClick}
  />
</div>
