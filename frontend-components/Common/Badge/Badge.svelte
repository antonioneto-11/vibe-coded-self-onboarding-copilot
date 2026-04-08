<script lang="ts">
  export let text: string;
  export let type: string = 'success';
  export let displayIcon: string = 'false';
  export let inline: boolean = false;
  export let small: boolean = false;
  export let capitalize: boolean = true;
  export let padding: boolean = false;
  export let fillSpace: boolean = false;
</script>

<div
  class={`custom-badge ${type}`}
  class:inline
  class:capitalize
  class:small
  class:padding
  class:fill-space={fillSpace}
  data-testid="badge-component"
>
  {#if displayIcon === 'true'}
    <div class="badge-icon-container" data-testid="badge-icon-container">
      <slot name="icon" />
    </div>
  {/if}
  <div class="text-container">
    {text}
  </div>
</div>

<style lang="postcss">
  .custom-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.125rem 0.435rem 0.125rem 0.435rem;
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.125rem;
    border-radius: 0.25rem;
    background-color: #ecfdf3;
    color: #027a48;
    width: fit-content;
  }

  .capitalize {
    text-transform: capitalize;
  }
  .padding {
    padding: 1rem;
  }
  .fill-space {
    width: 100%;
  }

  .small {
    height: fit-content;
  }

  .text-container {
    margin-top: 0.125rem;
  }

  .success {
    background-color: #ecfdf3;
    color: #027a48;
  }

  .blue {
    background-color: #eff8ff;
    color: #175cd3;
  }

  .gray {
    background-color: #f2f4f7;
    color: #344054;
  }

  .orange {
    background-color: #fffaeb;
    color: #b54708;
  }

  .indigo {
    background-color: #eef4ff;
    color: #3538cd;
  }

  .contactBlue {
    background: #ecf1fb;
    color: #4c74c9;
  }

  .yellow {
    background-color: #fffaeb;
    color: #e6b61a;
  }

  .red {
    background-color: #ffebeb;
    color: #e61a1a;
  }

  .warning {
    background-color: #ffebeb;
    color: #b54708;
  }

  .badge-icon-container {
    margin-right: 0.25rem;
  }

  .inline {
    white-space: nowrap;
  }

  .dark-blue {
    background-color: #eef4ff;
    color: #3538cd;
  }

  .dark-orange {
    background-color: #fffaeb;
    color: #ff5733;
  }

  .new-table-orange {
    background-color: #ffeee2;
    color: #bf5a00;
  }

  .white {
    background-color: white;
    color: #344054;
    border: 1px solid #f2f4f7;
  }

  .grey {
    background-color: #f8f9fc;
    color: #363f72;
  }

  .dark-gray {
    background-color: #fff;
    color: #344054;
  }

  .draft {
    background-color: #fdf6b2;
    color: #dc6803;
  }
</style>
