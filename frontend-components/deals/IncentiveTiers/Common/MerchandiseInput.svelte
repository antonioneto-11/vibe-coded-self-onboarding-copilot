<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import {
    handleDescriptionFocus,
    handleDescriptionFocusOut,
    handleDescriptionInput,
    handleDescriptionKeydown,
  } from 'Components/deals/IncentiveTiers/Common/MerchandiseInput/utility';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import {onMount} from 'svelte';

  export let incentiveTier: IncentiveTier;

  let merchandiseText: string = '';
  let merchandiseSwitchState = merchandiseText && merchandiseText.length > 0;
  let lastKeyPressed = '';
  let descriptionTextarea: HTMLTextAreaElement;

  onMount(() => {
    if (
      incentiveTier.merchandiseList &&
      incentiveTier.merchandiseList.length > 0
    ) {
      merchandiseText = formatListToText(incentiveTier.merchandiseList);
      merchandiseSwitchState = true;
    } else {
      merchandiseSwitchState = false;
    }
  });

  const formatListToText = (list: string[]): string => {
    return list.map(item => '✓ ' + item.trim()).join('\n');
  };

  $: if (merchandiseSwitchState) {
    incentiveTier.merchandiseList = merchandiseText
      .split('\n')
      .filter(item => item.trim() !== '')
      .map(item => {
        const trimmedItem = item.trim();
        if (trimmedItem.startsWith('✓ ')) {
          return trimmedItem.substring(2);
        } else if (trimmedItem.startsWith('✓')) {
          return trimmedItem.substring(1);
        }
        return trimmedItem;
      });
  }

  const onKeydown = (event: KeyboardEvent) => {
    handleDescriptionKeydown(event, descriptionTextarea, key => {
      lastKeyPressed = key;
    });
  };

  const onFocus = () => {
    handleDescriptionFocus(descriptionTextarea);
  };

  const onBlur = () => {
    handleDescriptionFocusOut(descriptionTextarea);
  };

  const onInput = () => {
    handleDescriptionInput(descriptionTextarea, lastKeyPressed);
  };

  const handleSwitchChange = (checked: boolean) => {
    if (!checked) {
      merchandiseText = '';
      incentiveTier.merchandiseList = [];
    }
  };
</script>

<div
  class={`border p-3 rounded-2xl bg-[#f9fafb] !mt-[0.25rem] ${
    merchandiseSwitchState ? '!border-[#ABD6D3]' : '!border-[#EAECF0]'
  }`}
  data-testid="merchandise-container"
>
  <div class="flex justify-between text-center">
    <div class="flex text-center content-center gap-2">
      <Icon name="apparel" size="24dp" class="text-[#667085]" />
      <h2
        class="font-inter text-[0.875rem] font-medium self-center leading-[1.25rem] text-left text-[#1D2939]"
      >
        Merchandise
      </h2>
    </div>
    <Switch
      bind:checked={merchandiseSwitchState}
      name="merchandiseSwitch"
      on:change={() => handleSwitchChange(merchandiseSwitchState)}
    />
  </div>

  {#if merchandiseSwitchState}
    <div class="flex flex-col">
      <label
        for="merchandiseList"
        class="mt-3 mb-2 font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#1D2939]"
      >
        Description
      </label>
      <textarea
        name="merchandiseList"
        id="merchandiseList"
        class="px-[0.875rem] py-[0.625rem] rounded-[0.25rem] border border-[#D0D5DD] shadow-[0px_1px_2px_0px_#1018280D]"
        data-testid="merchandise-list-textarea"
        bind:this={descriptionTextarea}
        on:keydown={onKeydown}
        on:focus={onFocus}
        on:blur={onBlur}
        on:input={onInput}
        bind:value={merchandiseText}
      />
    </div>
  {/if}
</div>
