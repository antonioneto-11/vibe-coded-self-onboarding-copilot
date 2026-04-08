<script lang="ts">
  import type {LinkPosition} from 'Components/AgreementTab/OfferingOverview/types';

  import Description from './Description.svelte';
  import Field from './Field.svelte';
  import Label from './Label.svelte';

  export let value: string = '';
  export let label: string = '';
  export let description: string = '';
  export let isEditable: boolean = true;
  export let link: {text: string; href: string; position: LinkPosition} = null;
  export let row = false;
</script>

<Field {row}>
  <Label
    slot="label"
    text={label}
    description={row ? '' : description}
    {link}
  />

  <div
    class="input-container"
    class:w-100={row}
    slot="input"
    data-testid={$$props['data-testid']}
  >
    <slot name="decoration" />
    <input
      class={`input ${$$props.class}`}
      data-testid={`agreement-input-${$$props['data-testid']}`}
      bind:value
      on:blur
      disabled={!isEditable}
      id={$$props.id}
    />
  </div>

  <div slot="description" class:mt-2={row}>
    {#if row && description}
      <Description text={description} {link} />
    {/if}
  </div>
</Field>

<style lang="scss">
  .input {
    background: #fff;
    border: 1px solid #d0d5dd;
    border-radius: 4px;
    color: #667085;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    padding: 0.625rem 0.875rem;
    width: 100%;

    &.security-price {
      border-left-color: transparent;
      flex: 3;
    }

    &.investment-amount {
      border-radius: 0 4px 4px 0;
      border-left-color: transparent;
      flex: 3;
    }

    &.page-url {
      border-radius: 0 4px 4px 0;
      flex: 3;
    }

    &::placeholder {
      color: #101828 !important;
      opacity: 0.8;
    }

    &:focus {
      border-color: #2e9990;
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / 15%),
        0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(73 177 170 / 50%);
      outline: none;
    }
  }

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
  }
</style>
