<script lang="ts">
  import type {Section} from 'Store/ibex/checkouts/sectionsStore';

  export let section: Section;
</script>

<div
  class="py-2 section-item"
  class:disabled={section.disabled}
  id={section.id}
  data-testid="{section.id}-section"
>
  <slot />
</div>

<style lang="postcss">
  .disabled {
    cursor: default !important;
    opacity: 0.6;

    & :global(*) {
      cursor: default !important;
    }
  }

  .section-item {
    border-top: 1px solid
      var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
    scroll-margin: 5rem;
  }
</style>
