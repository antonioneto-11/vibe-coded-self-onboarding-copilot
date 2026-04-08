<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';

  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import ToggleSwitch from 'Components/Common/ToggleSwitch.svelte';
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';

  export let fundedByEnabled: boolean = false;
  export let fundedByOffset: number;
  export let lastPlanActive: boolean;
</script>

<div class="funding-deadline-container">
  {#if $newStyleStore}
    <div class="flex flex-col py-6 space-y-4">
      <div class="flex items-center !justify-between w-full">
        <label
          for="funded-by-enabled"
          class="font-medium text-sm text-[#1d2939] m-0"
          >Set funding deadline</label
        >
        <Switch
          id="funded-by-enabled"
          name="funded_by_enabled"
          disabled={lastPlanActive}
          size="20dp"
          bind:checked={fundedByEnabled}
        />
      </div>

      <div>
        Funding deadline should be set <b>prior</b> to starting the discount plan,
        it cannot be modified after a plan has started. If a funding deadline is not
        set, Signed investors will stay at their entry discount price indefinitely
        by default.
      </div>

      <div class="flex items-center !justify-between w-full">
        <label
          for="funded-by-offset"
          class="!font-medium text-sm text-[#1d2939]"
          >Set days after signature & tier end date
        </label>

        <MaskedInput
          id="funded-by-offset"
          name="funded_by_offset"
          iMaskOptions={{
            mask: Number,
            scale: 0,
          }}
          containerClass="m-0"
          class="disabled:bg-[--text-input-variants-disabled-true-base-bg-color] disabled:active:shadow-none disabled:text-[--text-input-variants-disabled-true-label-color]"
          unmask="typed"
          disabled={!fundedByEnabled || lastPlanActive}
          bind:value={fundedByOffset}
        />
      </div>
    </div>
  {:else}
    <div class="funding-deadline-column">
      <label for="funding-deadline">Set funding deadline</label>
      <p data-testid="funding-deadline-text">
        Funding deadline should be set <b>prior</b> to starting the discount plan,
        it cannot be modified after a plan has started. If a funding deadline is not
        set, Signed investors will stay at their entry discount price indefinitely
        by default.
      </p>
    </div>
    <div class="funding-deadline-column funding-deadline-inputs-container">
      <fieldset>
        <ToggleSwitch
          label="Enabled"
          bind:checked={fundedByEnabled}
          name="funded_by_enabled"
          disabled={lastPlanActive}
        />
      </fieldset>
      <div class="funding-deadline-inputs">
        <MaskedInput
          name="funded_by_offset"
          iMaskOptions={{
            mask: Number,
            scale: 0,
          }}
          unmask="typed"
          disabled={!fundedByEnabled || lastPlanActive}
          bind:value={fundedByOffset}
        />
        <label for="funded_by_offset" class="label-right">
          <p>Days after signature & tier end date</p>
        </label>
      </div>
    </div>
  {/if}
</div>

<style lang="postcss">
  .funding-deadline-container {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    width: 100%;
    font-size: 0.875rem;

    & .funding-deadline-column {
      display: flex;
      flex-direction: column;
      padding: 1rem;
      flex-grow: 1;
      flex-basis: 50%;

      &.funding-deadline-inputs-container {
        flex-grow: 4;
        gap: 0.5rem;
      }

      & .funding-deadline-inputs {
        display: flex;
        align-items: baseline;
        gap: 0.5rem;
        flex-wrap: wrap;

        & .label-right {
          font-weight: 400;
          margin-bottom: 0;
        }
      }
    }
  }

  @media (max-width: 768px) {
    .funding-deadline-container {
      flex-direction: column;

      & .funding-deadline-column {
        flex-grow: unset;
        flex-basis: unset;
      }
    }
  }
</style>
