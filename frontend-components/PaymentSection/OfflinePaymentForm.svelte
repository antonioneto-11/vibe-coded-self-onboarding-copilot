<script lang="ts">
  import {onMount} from 'svelte';
  import {
    descriptionStore,
    paymentMethodStore,
    successMessageStore,
  } from 'Store/wireNewStore';
  import type {LaunchChecklistSection} from 'Store/launchChecklistStore';
  import {navLinksStore} from 'Store/navLinksStore';
  import {PaymentsStepName} from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';

  import FloatingContainer from 'Components/Common/FloatingContainer/FloatingContainer.svelte';
  import BeneficiaryInformation from 'Components/deals/paymentMethods/wireNew/BeneficiaryInformation.svelte';
  import Button from 'Components/PaymentSection/locals/Button.svelte';
  import BankInformation from 'Components/deals/paymentMethods/wireNew/BankInformation.svelte';

  export let paymentMethodId = '';
  export let description = '';
  export let launchChecklistProgress: LaunchChecklistSection[] = [];

  let isButtonEnabled = false;
  let activeTab = 'bank-information-form';
  let buttonLabel = '';

  const isBankInformationComplete = launchChecklistProgress
    .find(({label}) => label === 'Payments')
    ?.substeps.find(
      ({label}) => label === PaymentsStepName.BANK_INFORMATION
    )?.completed;

  $: windowHash = window.location.hash;
  $: if (windowHash) {
    activeTab = windowHash.split('#')[1];
  }
  $: if (activeTab) {
    buttonLabel =
      activeTab === 'beneficiary-information-form' ? 'Save' : 'Continue';
  }

  onMount(() => {
    successMessageStore.cleanMessage();
    descriptionStore.setDescription(description);
    paymentMethodStore.setId(paymentMethodId);

    if (!windowHash) {
      activeTab = isBankInformationComplete
        ? 'beneficiary-information-form'
        : 'bank-information-form';
    }
  });

  const hashChange = (event: HashChangeEvent) => {
    activeTab = event.newURL.split('#')[1];
  };

  const handleInput = () => {
    isButtonEnabled = true;
  };

  const handleSave = async () => {
    await navLinksStore.fetchNavLinks();
  };
</script>

<div class="content">
  {#if $successMessageStore.isNotEmpty}
    <div class="success">
      {$successMessageStore.message}
    </div>
  {/if}

  {#if activeTab === 'bank-information-form'}
    <BankInformation forSideNav={true} on:input={handleInput} />
  {:else if activeTab === 'beneficiary-information-form'}
    <BeneficiaryInformation forSideNav={true} on:input={handleInput} />
  {/if}

  {#if isButtonEnabled}
    <FloatingContainer>
      <Button
        {isButtonEnabled}
        buttonFor={activeTab}
        {buttonLabel}
        on:save={handleSave}
      />
    </FloatingContainer>
  {/if}
</div>

<svelte:window on:hashchange={hashChange} />

<style lang="scss">
  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    width: 100%;
    margin-top: 3rem;
  }

  .success {
    background-color: #d4edda;
    margin-bottom: 2rem;
    color: #155724;
    font-size: smaller;
    width: 80%;
    text-align: center;
    padding: 0.75rem 1.25rem;
    border: 1px solid transparent;
    border-radius: 0.25rem;
  }
</style>
