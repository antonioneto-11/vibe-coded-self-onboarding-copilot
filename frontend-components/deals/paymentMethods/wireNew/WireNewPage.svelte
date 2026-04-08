<script lang="ts">
  import BankInformation from './BankInformation.svelte';
  import BeneficiaryInformation from './BeneficiaryInformation.svelte';
  import {
    activeTabStore,
    paymentMethodStore,
    descriptionStore,
    successMessageStore,
  } from 'Store/wireNewStore';
  import {onMount} from 'svelte';

  export let paymentMethodId = '';
  export let description = '';

  $: informationTab = $activeTabStore.bankInformationIsActive
    ? BankInformation
    : BeneficiaryInformation;

  onMount(() => {
    successMessageStore.cleanMessage();
    descriptionStore.setDescription(description);
    paymentMethodStore.setId(paymentMethodId);
    activeTabStore.activateBankInformation();
  });
</script>

<div class="container">
  <div class="alert">
    <i class="fas fa-fw fa-sm fa-exclamation-triangle" />
    Because this is an offline payment method, note that you, as the issuer, are responsible
    for manually reconciling transactions and ensuring funds are marked on the Dealmaker
    platform.
  </div>
  {#if $successMessageStore.isNotEmpty}
    <div class="success">
      {$successMessageStore.message}
    </div>
  {/if}
  <div class="row mt-2">
    <nav class="nav nav-pills flex-column col-md-4 border-right">
      <div
        class="nav-link tab"
        class:bg-secondary={$activeTabStore.bankInformationIsActive}
        class:disabled={!$activeTabStore.bankInformationIsActive}
      >
        Step 1. Bank Information
      </div>
      <div
        class="nav-link tab"
        class:bg-secondary={$activeTabStore.beneficiaryInformationIsActive}
        class:disabled={!$activeTabStore.beneficiaryInformationIsActive}
      >
        Step 2. Beneficiary Information
      </div>
    </nav>
    <svelte:component this={informationTab} />
  </div>
</div>

<style>
  .container {
    padding-right: 2.5rem;
    padding-left: 2.5rem;
    margin-top: 1rem;
  }

  .alert {
    background-color: #e5e4e2;
    font-size: smaller;
    margin-bottom: 1rem;
  }

  .success {
    background-color: #d4edda;
    margin-bottom: 1rem;
    color: #155724;
    font-size: smaller;
    padding: 0.75rem 1.25rem;
    border: 1px solid transparent;
    border-radius: 0.25rem;
  }

  .tab {
    font-weight: bold;
  }

  .disabled {
    color: #808080;
  }
</style>
