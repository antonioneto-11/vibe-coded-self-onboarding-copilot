<script lang="ts">
  import {LinkPosition} from 'Components/AgreementTab/OfferingOverview/types';

  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';

  import AgreementField from './AgreementField.svelte';

  const currencies: string[] = $offeringDetailsStore.currencies;
  const isPriceEditable: boolean = $offeringDetailsStore.state === 'draft';

  let link: {text: string; href: string; position: LinkPosition} = null;

  if (!isPriceEditable) {
    link = {
      text: 'click here',
      href: `/deals/${$offeringDetailsStore.id}/settings/price_changes/edit`,
      position: LinkPosition.END,
    };
  }
</script>

<AgreementField
  id="security-price"
  label="Security price"
  description={$offeringDetailsStore.state === 'amending' &&
    'To change the price of this offering'}
  {link}
  class="investment-amount"
  data-testid="agreement-security-price"
  bind:value={$offeringDetailsStore.price_per_security}
  isEditable={isPriceEditable}
>
  <select
    slot="decoration"
    class="select-currency decoration"
    bind:value={$offeringDetailsStore.currency}
    disabled={!isPriceEditable}
  >
    {#each currencies as currency}
      <option value={currency}>
        {currency}
      </option>
    {/each}
  </select>
</AgreementField>
