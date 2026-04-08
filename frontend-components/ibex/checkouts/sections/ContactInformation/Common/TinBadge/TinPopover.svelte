<script lang="ts">
  import Popover from 'Catalyst/components/Popover/Popover.svelte';

  export let trigger: 'click' | 'hover';
</script>

<div>
  <slot />
  <Popover placement="top" {trigger}>
    <div
      class="p-4 font-inter font-normal text-sm leading-6 tracking-normal max-w-[15rem]"
      data-testid="popover-content"
    >
      <div class="popover-content-text">
        We use highly secure encryption in handling your information. SEC &
        Treasury regulation requires us to collect SSN for transactions.
      </div>
      <button
        type="button"
        class="learn-more-link z-[99]"
        on:click|stopPropagation
      >
        Learn more
      </button>
    </div>
  </Popover>
</div>

<style lang="postcss">
  .popover-content-text {
    margin-bottom: 0.5rem;
    color: var(--palettes-neutral-575);
  }

  .learn-more-link {
    font-weight: 600;
    color: var(--primary);
    cursor: pointer;
  }
</style>
