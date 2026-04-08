<script lang="ts">
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {dollarMask} from 'Utility/formatters/mask';
  import {isCaAcknowledgementChecked} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import {onDestroy} from 'svelte';

  // Investment amount to be displayed in the Tooltip
  const investmentAmount = dollarMask($investor?.investment_amount);

  // Reset the checkbox state when the component is destroyed
  onDestroy(() => {
    $isCaAcknowledgementChecked = false;
  });
</script>

<div class="ca-acknowledgement-checkbox" id="ca-acknowledgement-checkbox">
  <span class="checkbox-with-tooltip">
    <Checkbox
      bind:isChecked={$isCaAcknowledgementChecked}
      name="ca-acknowledgement-checkbox"
      label={'By checking this box, I have agreed to the risks associated with this investment.'}
    />
    <CustomTooltip>
      <div slot="source">
        <HelpCircle />
      </div>
      <div slot="htmlMarkup" data-testid="ca-acknowledgement-tooltip">
        <p>
          Risk of loss – You could lose your entire investment of USD {investmentAmount}
        </p>
        <p>
          Liquidity risk – You may not be able to sell your investment quickly –
          or at all.
        </p>
        <p>
          Lack of information – You may receive little or no information about
          your investment.
        </p>
        <p>
          Lack of advice – You will not receive advice from the salesperson
          about whether this investment is suitable for you unless the
          salesperson is registered. The salesperson is the person who meets
          with, or provides information to, you about making this investment. To
          check whether the salesperson is registered, go to <a
            href="https://www.aretheyregistered.ca"
            target="_blank">aretheyregistered.ca</a
          >
        </p>
      </div>
    </CustomTooltip>
  </span>
</div>

<style lang="scss">
  .checkbox-with-tooltip {
    display: flex;
  }

  #ca-acknowledgement-checkbox {
    padding: 1rem 0;

    & :global(.checkbox-container .checkmark:after) {
      left: 0.275rem;
      top: 0.04rem;
      width: 0.375rem;
      height: 0.625rem;
      border-color: var(--palettes-brand-color-500, #1570ef);
      border-radius: 0.065rem;
      border-width: 0 0.125rem 0.125rem 0;
      -webkit-transform: rotate(45deg);
      -ms-transform: rotate(45deg);
      transform: rotate(45deg);
    }

    & :global(.checkbox-container input:checked ~ .checkmark) {
      border: 0.065rem solid var(--palettes-brand-color-500, #1570ef);
    }

    & :global(.checkbox-container) {
      color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));
    }

    & :global(.checkmark) {
      top: 0.125rem;
    }
  }
</style>
