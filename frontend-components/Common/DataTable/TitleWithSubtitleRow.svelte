<script lang="ts">
  export let title: string = '';
  export let securityType: string = '';
  export let pricePerSecurity: string = '';
  export let currency: string = '';

  const subTitle: string =
    securityType && pricePerSecurity && currency
      ? `${securityType} at ${pricePerSecurity} ${currency}`
      : '';
</script>

<div class="row-title">
  {title}
  {#if subTitle}
    <div class="row-subtitle">
      {subTitle}
    </div>
  {/if}
</div>

<style lang="postcss">
  .row-title {
    color: #526582;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;

    & .row-subtitle {
      color: #75859e;
      font-weight: 400;
    }
  }
</style>
