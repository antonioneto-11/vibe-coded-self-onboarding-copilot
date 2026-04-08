<script lang="ts">
  import {notOwner} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let parentDisabled: boolean = false;
  let className: string = '';
  export {className as class};

  let disabled: boolean = parentDisabled;

  $: disabled = $notOwner || parentDisabled;
</script>

<div class={className}>
  {#if $notOwner}
    <div class="error-message">
      <span data-testid="not-investor-notification"
        >This user cannot perform this action on the investor’s behalf.</span
      >
    </div>
  {/if}
  <slot {disabled} />
</div>

<style lang="postcss">
  .error-message {
    position: relative;
    color: #c2c2c2;
    top: 0.15rem;
    font-size: 0.75rem;
    line-height: 1rem;
    padding: 0.5rem 0;
  }
</style>
