<script lang="ts">
  export let title = '';
  export let description = '';
  export let isMediumSize = false;
</script>

<header {...$$props}>
  <div class={isMediumSize ? 'isMediumSize' : 'isLargeSize'}>{title}</div>
  <p>{description}</p>
</header>

<style lang="postcss">
  header > * + * {
    margin-top: 4px !important;
  }

  .isMediumSize {
    color: #262626;
    font-size: 1.125rem; /* 18px */
    font-weight: 500;
    line-height: 1.5555555; /* 28 / 18 */
    margin: 0;
  }

  .isLargeSize {
    color: #262626;
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 1.3333333;
    margin: 0;
  }

  p {
    color: #595959;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
    margin: 0;
  }
</style>
