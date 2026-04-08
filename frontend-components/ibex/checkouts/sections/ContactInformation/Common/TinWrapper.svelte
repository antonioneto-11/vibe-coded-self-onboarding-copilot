<!--
  @component TinWrapper.svelte
  @deprecated Use SecureMaskedInput.svelte from application/app/frontend/Catalyst/components/SecureMaskedInput/SecureMaskedInput.svelte
  @todo Remove this in favour of SecureMaskedInput.svelte and TinBadgeWithPopover should be imported independently.
-->

<script lang="ts">
  import MaskedFormManagerInput from 'Components/Common/FormManager/MaskedInput.svelte';
  import MaskedFormInput from 'Components/Common/Form/MaskedInput.svelte';
  import TinBadge from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadge.svelte';
  import TinHelp from 'Components/InvestorProfile/HelpBoxes/TinHelp.svelte';
  import {validSupportedTinCountry} from 'Utility/checkoutFlow/contactInformation/tinMask';
  import {
    tinMask as getTinMask,
    tinPlaceholder as getTinPlaceholder,
  } from 'Utility/commons/tinMask';
  import {flagStore} from 'Utility/checkoutFlow/checkoutSubscriptions';
  import TinBadgeWithPopover from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadgeWithPopover.svelte';
  import {ukCode} from 'Utility/commons/countries/codes';
  import {getNationalIdLabel} from 'Utility/commons/countries/nationalIdLabels';
  import Input from 'Components/Common/Form/Input.svelte';
  import FormManagerInput from 'Components/Common/FormManager/Input.svelte';
  import {tick} from 'svelte';
  export let countryCode: string;
  export let tin: string;
  export let name: string;
  export let label: string = '';

  export let tinPlaceholder: string = '';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let tinMask: any = '';
  export let disabled: boolean = false;
  export let showBadge: boolean = true;
  export let showTinHelp: boolean = true;
  export let alwaysShowTin: boolean = false;
  export let usingFormManager: boolean = true;
  export let isEditingTin: boolean = !tin || (tin && !tin.includes('*'));

  // Styling props
  export let className: string = '';
  export let containerClass: string = '';
  export let labelClass: string = '';
  export let newLayout: boolean = false;

  const component = usingFormManager ? MaskedFormManagerInput : MaskedFormInput;

  const inputComponent = usingFormManager ? FormManagerInput : Input;

  $: if (!disabled && !tin) {
    isEditingTin = true;
  }
  $: mask = tinMask || getTinMask(countryCode);
  $: placeholder = tinPlaceholder || getTinPlaceholder(countryCode);
  $: collectingTin = alwaysShowTin || validSupportedTinCountry(countryCode);
  $: nationalIdCountryCode = countryCode === ukCode ? ukCode : undefined;
  $: nationalId = getNationalIdLabel(nationalIdCountryCode);

  $: investorConversionUpdatedMessaging =
    flagStore.investor_conversion_updated_messaging;

  let tinRef: HTMLInputElement;

  const toggleEditTin = () => {
    isEditingTin = true;
    tin = '';
    tick().then(() => {
      tinRef?.focus();
    });
  };
</script>

<div class="custom-input-group">
  {#if collectingTin}
    {#if isEditingTin}
      <svelte:component
        this={component}
        bind:inputElement={tinRef}
        class={className}
        iMaskOptions={{mask: mask}}
        bind:value={tin}
        {placeholder}
        {containerClass}
        {labelClass}
        {name}
        {disabled}
        {newLayout}
        {label}
        on:blur
        on:focus
        inputmode="text"
      />
    {:else}
      <div class="relative">
        <svelte:component
          this={inputComponent}
          {name}
          bind:value={tin}
          disabled
        />
        {#if !disabled}
          <button
            class="edit-button"
            data-testid="edit-tin-button"
            on:click={toggleEditTin}
          >
            Edit
          </button>
        {/if}
      </div>
    {/if}
  {/if}

  {#if !investorConversionUpdatedMessaging}
    {#if showTinHelp && collectingTin}
      <div class="tin-help-container">
        <TinHelp {nationalId} />
      </div>
    {/if}

    {#if showBadge}
      <div>
        <TinBadge />
      </div>
    {/if}
  {:else}
    <TinBadgeWithPopover {collectingTin} {nationalId} addPadding={true} />
  {/if}
</div>

<style lang="postcss">
  .tin-help-container {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .edit-button {
    position: absolute;
    right: 0.5rem;
    top: 0.5rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-1000, #000000));
  }

  /*
  TODO: This style is repeated in multiple components.
  We should create a shared utility to DRY this up.
  */
  .custom-input-group {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;

    & > :global(.input-group) {
      & :global(input) {
        box-sizing: border-box;
        padding: 0.625rem 0.875rem;
        gap: 0.5rem;
        height: 2.75rem;
        background: var(
          --dm-bg-primary-color,
          var(--palettes-neutral-0, #ffffff)
        );
        border: 0.065rem solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
        box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
        border-radius: 0.25rem;
        align-self: stretch;
        flex: 1 1 0%;
        color: var(
          --dm-text-primary-color,
          var(--palettes-neutral-1000, #000000)
        );
      }
      & :global(.input-group-prepend) {
        border: 1px solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
        box-shadow: 0 0.065rem 0.125rem rgb(16 24 40 / 5%);
        border: 1px solid
          var(--dm-input-border-color, var(--palettes-neutral-150, #d9d9d9));
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-575, #667085)
        );
        font-size: 1rem;
        border-radius: 0.25rem 0 0 0.25rem;
      }
    }
  }
</style>
