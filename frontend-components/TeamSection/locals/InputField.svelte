<script lang="ts">
  import Label from 'Components/TeamSection/locals/Label.svelte';

  export let value: string;
  export let label: string;
  export let description: string = '';
  export let isEditable: boolean = true;
  export let link: {text: string; href: string} = null;
</script>

<div class="input-container">
  <Label text={label} {description} {link} />
  <input
    class={`input ${$$props.class}`}
    data-testid={$$props['data-testid']}
    name={$$props['name']}
    bind:value
    on:blur
    disabled={!isEditable}
    id={$$props.id}
  />
</div>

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

  .input-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.375rem;
    flex: 1 0 0;
  }
</style>
