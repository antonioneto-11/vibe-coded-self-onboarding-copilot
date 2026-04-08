<script lang="ts">
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';

  export let label: string;
  export let testId: string = '';
  export let tooltipText: string = null;
</script>

<div class="flex items-baseline m-0" data-testid={testId}>
  <div
    class="flex-1 flex gap-2 justify-start font-medium text-[#1d2939] text-sm"
  >
    {label}
    {#if tooltipText}
      <Tooltip id="tin-tooltip" {tooltipText} position="left">
        <HelpCircle />
      </Tooltip>
    {/if}
  </div>
  <div class="flex-1 form-field">
    <slot />
  </div>
</div>

<style lang="postcss">
  .form-field {
    & :global(.append) {
      align-items: center;
      display: flex;
    }

    & :global(.select) {
      background-color: white;
    }

    & :global(.form-group) {
      margin: 0;
    }

    & :global(.date-container) {
      & :global(.input-group) {
        & :global(input) {
          border-radius: 0.25rem;
          border: 0.065rem solid #d0d5dd;
        }
      }
    }

    & :global(.input-group) {
      & :global(input) {
        position: relative;
        box-sizing: border-box;
        padding: 0.625rem 0.875rem;
        gap: 0.5rem;
        height: 2.75rem;
        background: #ffffff;
        border: 0.065rem solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
        border-radius: 0.25rem;
        align-self: stretch;
      }
      & :global(.input-group-prepend) {
        border: 1px solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgb(16 24 40 / 5%);
        border: 1px solid #d9d9d9;
        color: #667085;
        font-size: 1rem;
        border-radius: 0.25rem 0 0 0.25rem;
      }
    }

    & :global(.form-group) {
      & :global(input) {
        border-radius: 0.25rem;
        border: 0.065rem solid #d0d5dd;
        box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
      }
    }
  }
</style>
