<script lang="ts">
  export let title: string;
  export let description: string;
  export let boxTestId: string = 'summary-box-placeholder';
</script>

<div class="summary-box mt-3" data-testId={boxTestId}>
  <h5 class="mx-0 mt-0 header">{title}</h5>
  <p class="description">
    {description}
  </p>

  <div class="button-call-to-action">
    <slot name="button" />
  </div>
</div>

<style lang="postcss">
  .summary-box {
    background: white;
    border-radius: 0.5rem;
    padding: 1rem;

    & .header {
      color: #2e2e2d;
      margin: 1rem;
    }

    & .description {
      color: var(--Gray-600, #475467);
      font-size: 0.875rem;
      font-weight: 400;
    }
  }
</style>
