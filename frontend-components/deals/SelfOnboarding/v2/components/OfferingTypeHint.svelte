<script lang="ts">
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  export let offeringType = '';
</script>

{#if offeringType && !offeringType.includes('Other')}
  <div class="outer-container" data-testid="offering-type-hint">
    <InfoCircle />
    <p>
      Based on the choices above, the offering type is <strong
        >{offeringType}</strong
      >
    </p>
  </div>
{/if}

<style lang="scss">
  .outer-container {
    padding: 0 1rem;
    padding-top: 1rem;
    margin: 2rem 0 1rem 0;
    display: flex;
    border-radius: 0.25rem;
    border: 1px solid #abd6d3;
    background: #fafcfc;
    color: #257a73;
    font-size: 0.875rem;
    font-weight: 500;

    & p {
      margin-left: 0.5rem;
    }
  }
</style>
