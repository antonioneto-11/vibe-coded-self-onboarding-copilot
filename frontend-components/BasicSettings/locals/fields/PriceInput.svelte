<script lang="ts">
  import Field from 'Components/AgreementTab/OfferingOverview/locals/Field.svelte';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';
  import {priceMaskOption} from 'Utility/formatters/mask';

  export let value = '';
  export let label = '';
  export let description = '';
  export let isEditable = true;
  export let showError = false;
  export let name = '';
</script>

<Field>
  <Label slot="label" text={label} {description} />

  <div
    class="input-container"
    slot="input"
    data-testid={$$props['data-testid']}
  >
    <slot name="decoration" />
    <MaskedInput
      id={$$props.id}
      iMaskOptions={priceMaskOption}
      class={`input ${$$props.class} ${showError ? 'field-danger' : ''}`}
      containerClass="center"
      disabled={!isEditable}
      type="text"
      {name}
      on:input
      on:blur
      bind:value
    />
  </div>
</Field>

<style lang="scss">
  .input-container :global(.decoration:not(:empty)) {
    background: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 4px 0 0 4px;
    border-right-color: transparent;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;
    flex: 1;
  }

  .input-container {
    display: flex;
    width: 50%;

    & :global(input) {
      background: #fff;
      border: 1px solid #d0d5dd;
      border-radius: 4px;
      color: #667085;
      font-size: 1rem;
      font-weight: 400;
      line-height: 1.5;
      padding: 0.625rem 0.875rem;
      width: 100%;

      &:focus {
        border-color: #2e9990;
        box-shadow:
          inset 0 1px 0 rgb(255 255 255 / 15%),
          0 1px 1px rgb(0 0 0 / 8%),
          0 0 0 0.2rem rgb(73 177 170 / 50%);
        outline: none;
      }
    }
  }
</style>
