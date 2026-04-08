<script lang="ts">
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';

  export let conjugateVisitorAction: string = 'investing';
</script>

<div class="note" data-testId="international-payment-note">
  <span>Note for non US investors</span>
  <CustomTooltip>
    <div slot="source"><HelpCircle /></div>
    <div slot="htmlMarkup">
      <span>
        If you are located internationally and not {conjugateVisitorAction}
        in your local currency, you may need to call your credit card provider to
        pre-authorize the payment, at risk of it failing. Foreign exchange fees may
        be charged by your credit card provider.
      </span>
      <a
        class="btn-link whitelabeled-link"
        target="_blank"
        rel="noopener noreferrer"
        href="https://support.dealmaker.tech/hc/en-us/articles/360052244212-I-ve-been-charged-a-foreign-transaction-fee-"
        >Learn more here</a
      >
    </div>
  </CustomTooltip>
</div>

<style>
  .note {
    margin: 1.5rem 0;
    font-weight: 500;
    font-size: 0.875rem;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
  }
</style>
